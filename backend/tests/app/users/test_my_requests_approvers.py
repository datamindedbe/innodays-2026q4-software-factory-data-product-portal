from app.abstract_data_product.input_ports.enums import InputPortRequestDecision
from app.authorization.role_assignments.enums import DecisionStatus
from app.authorization.roles.schema import Scope
from app.core.authz.actions import AuthorizationAction
from app.data_products.model import DataProductVisibility
from app.settings import settings
from tests.factories import (
    DataProductFactory,
    DataProductRoleAssignmentFactory,
    DatasetRoleAssignmentFactory,
    GroupFactory,
    GroupMembershipFactory,
    InputPortFactory,
    OutputPortFactory,
    RoleFactory,
    TechnicalAssetOutputPortAssociationFactory,
    UserFactory,
)

URL = "/api/v2/users/current/my_requests"


def _output_port_role(action):
    return RoleFactory(scope=Scope.DATASET, permissions=[action])


def _data_product_role(permissions):
    return RoleFactory(scope=Scope.DATA_PRODUCT, permissions=permissions)


def _approver_ids(client):
    response = client.get(URL)
    assert response.status_code == 200, response.text
    (request,) = response.json()["my_requests"]
    return {a["id"] for a in request["approvers"]}


class TestMyRequestsApprovers:
    def test_input_port__lists_all_approvers(self, client):
        user = UserFactory(external_id=settings.DEFAULT_USERNAME)
        input_port = InputPortFactory(
            request__requested_by=user,
            request__decision=InputPortRequestDecision.PENDING,
        )
        role = _output_port_role(
            AuthorizationAction.OUTPUT_PORT__APPROVE_DATAPRODUCT_ACCESS_REQUEST
        )
        approvers = [UserFactory(), UserFactory()]
        for approver in approvers:
            DatasetRoleAssignmentFactory(
                user_id=approver.id,
                role_id=role.id,
                output_port_id=input_port.output_port_id,
            )
        UserFactory()

        assert _approver_ids(client) == {str(a.id) for a in approvers}

    def test_input_port__includes_data_product_members_through_group(self, client):
        user = UserFactory(external_id=settings.DEFAULT_USERNAME)
        input_port = InputPortFactory(
            request__requested_by=user,
            request__decision=InputPortRequestDecision.PENDING,
        )
        data_product = input_port.output_port.data_product
        role = _data_product_role(
            [AuthorizationAction.OUTPUT_PORT__APPROVE_DATAPRODUCT_ACCESS_REQUEST]
        )
        member = UserFactory()
        group = GroupFactory()
        GroupMembershipFactory(group=group, member=member)
        DataProductRoleAssignmentFactory(
            data_product_id=data_product.id,
            identity_id=group.id,
            role_id=role.id,
            decision=DecisionStatus.APPROVED,
        )

        assert _approver_ids(client) == {str(member.id)}

    def test_input_port__no_approvers(self, client):
        user = UserFactory(external_id=settings.DEFAULT_USERNAME)
        InputPortFactory(
            request__requested_by=user,
            request__decision=InputPortRequestDecision.PENDING,
        )

        assert _approver_ids(client) == set()

    def test_input_port__decided_request_has_no_approvers(self, client):
        user = UserFactory(external_id=settings.DEFAULT_USERNAME)
        input_port = InputPortFactory(
            request__requested_by=user,
            request__decision=InputPortRequestDecision.APPROVED,
        )
        DatasetRoleAssignmentFactory(
            user_id=UserFactory().id,
            role_id=_output_port_role(
                AuthorizationAction.OUTPUT_PORT__APPROVE_DATAPRODUCT_ACCESS_REQUEST
            ).id,
            output_port_id=input_port.output_port_id,
        )

        assert _approver_ids(client) == set()

    def test_input_port__approver_on_hidden_data_product(self, client):
        user = UserFactory(external_id=settings.DEFAULT_USERNAME)
        output_port = OutputPortFactory(
            data_product=DataProductFactory(visibility=DataProductVisibility.HIDDEN)
        )
        InputPortFactory(
            output_port=output_port,
            request__requested_by=user,
            request__decision=InputPortRequestDecision.PENDING,
        )
        approver = UserFactory()
        DatasetRoleAssignmentFactory(
            user_id=approver.id,
            role_id=_output_port_role(
                AuthorizationAction.OUTPUT_PORT__APPROVE_DATAPRODUCT_ACCESS_REQUEST
            ).id,
            output_port_id=output_port.id,
        )

        assert _approver_ids(client) == {str(approver.id)}

    def test_technical_asset__lists_all_approvers(self, client):
        user = UserFactory(external_id=settings.DEFAULT_USERNAME)
        output_port = OutputPortFactory()
        TechnicalAssetOutputPortAssociationFactory(
            output_port=output_port,
            requested_by=user,
            status=DecisionStatus.PENDING,
        )
        role = _output_port_role(
            AuthorizationAction.OUTPUT_PORT__APPROVE_TECHNICAL_ASSET_LINK_REQUEST
        )
        approvers = [UserFactory(), UserFactory()]
        for approver in approvers:
            DatasetRoleAssignmentFactory(
                user_id=approver.id, role_id=role.id, output_port_id=output_port.id
            )

        assert _approver_ids(client) == {str(a.id) for a in approvers}

    def test_technical_asset__no_approvers(self, client):
        user = UserFactory(external_id=settings.DEFAULT_USERNAME)
        TechnicalAssetOutputPortAssociationFactory(
            requested_by=user, status=DecisionStatus.PENDING
        )

        assert _approver_ids(client) == set()

    def test_technical_asset__decided_request_has_no_approvers(self, client):
        user = UserFactory(external_id=settings.DEFAULT_USERNAME)
        output_port = OutputPortFactory()
        TechnicalAssetOutputPortAssociationFactory(
            output_port=output_port,
            requested_by=user,
            status=DecisionStatus.APPROVED,
        )
        DatasetRoleAssignmentFactory(
            user_id=UserFactory().id,
            role_id=_output_port_role(
                AuthorizationAction.OUTPUT_PORT__APPROVE_TECHNICAL_ASSET_LINK_REQUEST
            ).id,
            output_port_id=output_port.id,
        )

        assert _approver_ids(client) == set()

    def test_data_product_role__lists_users_and_group_members(self, client):
        user = UserFactory(external_id=settings.DEFAULT_USERNAME)
        data_product = DataProductFactory()
        approve = _data_product_role(
            [AuthorizationAction.DATA_PRODUCT__APPROVE_USER_REQUEST]
        )
        other = _data_product_role([AuthorizationAction.DATA_PRODUCT__DELETE_USER])
        direct = UserFactory()
        member = UserFactory()
        group = GroupFactory()
        GroupMembershipFactory(group=group, member=member)
        for identity in (direct, group):
            DataProductRoleAssignmentFactory(
                data_product_id=data_product.id,
                identity_id=identity.id,
                role_id=approve.id,
                decision=DecisionStatus.APPROVED,
            )
        DataProductRoleAssignmentFactory(
            data_product_id=data_product.id,
            identity_id=UserFactory().id,
            role_id=other.id,
            decision=DecisionStatus.APPROVED,
        )
        DataProductRoleAssignmentFactory(
            data_product_id=data_product.id,
            identity_id=UserFactory().id,
            role_id=approve.id,
            decision=DecisionStatus.PENDING,
        )
        DataProductRoleAssignmentFactory(
            data_product_id=data_product.id,
            identity_id=user.id,
            requested_by=user,
            role_id=other.id,
            decision=DecisionStatus.PENDING,
        )

        response = client.get(URL)
        assert response.status_code == 200, response.text
        pending = [
            r
            for r in response.json()["my_requests"]
            if r["decision"] == DecisionStatus.PENDING
        ]
        assert {a["id"] for a in pending[0]["approvers"]} == {
            str(direct.id),
            str(member.id),
        }

    def test_data_product_role__no_approvers(self, client):
        user = UserFactory(external_id=settings.DEFAULT_USERNAME)
        DataProductRoleAssignmentFactory(
            data_product_id=DataProductFactory().id,
            identity_id=user.id,
            requested_by=user,
            role_id=_data_product_role([]).id,
            decision=DecisionStatus.PENDING,
        )

        assert _approver_ids(client) == set()

    def test_data_product_role__decided_request_has_no_approvers(self, client):
        user = UserFactory(external_id=settings.DEFAULT_USERNAME)
        data_product = DataProductFactory()
        DataProductRoleAssignmentFactory(
            data_product_id=data_product.id,
            identity_id=UserFactory().id,
            role_id=_data_product_role(
                [AuthorizationAction.DATA_PRODUCT__APPROVE_USER_REQUEST]
            ).id,
            decision=DecisionStatus.APPROVED,
        )
        DataProductRoleAssignmentFactory(
            data_product_id=data_product.id,
            identity_id=user.id,
            requested_by=user,
            role_id=_data_product_role([]).id,
            decision=DecisionStatus.APPROVED,
        )

        response = client.get(URL)
        assert response.status_code == 200, response.text
        mine = [
            r
            for r in response.json()["my_requests"]
            if r["identity"]["id"] == str(user.id)
        ]
        assert mine[0]["approvers"] == []
