from typing import Sequence

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.authorization.role_assignments.data_product.model import (
    DataProductRoleAssignment,
)
from app.authorization.role_assignments.enums import DecisionStatus
from app.authorization.role_assignments.output_port.model import DatasetRoleAssignment
from app.core.authz import Action, Authorization
from app.data_products.output_ports.model import OutputPort
from app.database.database import UNFILTERED
from app.groups.model import GroupMembership
from app.users.model import User


def get_output_port_approvers(
    db: Session, output_port: OutputPort, action: Action
) -> Sequence[User]:
    approved_assignments = select(DataProductRoleAssignment.identity_id).where(
        DataProductRoleAssignment.data_product_id == output_port.data_product_id,
        DataProductRoleAssignment.decision == DecisionStatus.APPROVED,
    )
    candidate_ids = (
        select(DatasetRoleAssignment.user_id)
        .where(DatasetRoleAssignment.output_port_id == output_port.id)
        .union(
            approved_assignments,
            select(GroupMembership.member_identity_id).where(
                GroupMembership.group_id.in_(approved_assignments)
            ),
        )
    )
    candidates = (
        db.scalars(
            select(User).where(
                User.id.in_(candidate_ids), User.deactivated_at.is_(None)
            ),
            execution_options=UNFILTERED,
        )
        .unique()
        .all()
    )
    authorizer = Authorization(db)
    return [
        user
        for user in candidates
        if authorizer.has_access(
            sub=str(user.id),
            dom=str(output_port.data_product.domain.id),
            obj=str(output_port.id),
            parent=str(output_port.data_product_id),
            act=action,
        )
    ]
