import { FeedbackBridge } from '@/components/feedback/feedback-bridge.component.tsx';
import { LocalizedConfigProvider } from '@/components/layout/localized-config-provider/localized-config-provider.component.tsx';
import { BreadcrumbProvider } from '@/components/layout/navbar/breadcrumbs/breadcrumb.context.tsx';
import { AppRoutes } from '@/routes.tsx';

function App() {
    return (
        <LocalizedConfigProvider>
            <FeedbackBridge />
            <BreadcrumbProvider>
                <AppRoutes />
            </BreadcrumbProvider>
        </LocalizedConfigProvider>
    );
}

export default App;
