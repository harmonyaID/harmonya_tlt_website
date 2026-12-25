import { HOME_PATH, ISLAND_GUIDE_PATH } from '@/config/pagePath.config'
import ThankYouPageTemplate from '@/page/@template/ThankYouPageTemplate'

// The text covers both MAILCHIMP_DOUBLE_OPT_IN modes
const SuccessSubscribe = () => {
    return (
        <ThankYouPageTemplate
            title="Thanks for subscribing!"
            description={
                <>
                    <p className="fs-16 text-white">
                        Travel tips, island news and special offers are on their
                        way to your inbox.
                    </p>
                    <p className="fs-16 text-white">
                        If you receive a confirmation email from us, please
                        click the link inside to complete your subscription.
                        Can’t find it? Check your spam folder.
                    </p>
                </>
            }
            button1={{
                label: 'EXPLORE THE ISLAND GUIDE',
                path: ISLAND_GUIDE_PATH,
            }}
            button2={{
                label: 'Back to home',
                path: HOME_PATH,
            }}
        />
    )
}

export default SuccessSubscribe
