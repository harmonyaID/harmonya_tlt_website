import { HOME_PATH, STAY_PATH } from '@/config/pagePath.config'
import ThankYouPageTemplate from '@/page/@template/ThankYouPageTemplate'

// Thank you page khusus form INQUIRY di detail property / property variant
const SuccessPropertyInquiry = () => {
    return (
        <ThankYouPageTemplate
            title="Thanks for your inquiry!"
            description={
                <>
                    <p className="fs-16 text-white">
                        We’ve received your question about this property and
                        our team will get back to you by email shortly.
                    </p>
                </>
            }
            button1={{
                label: 'EXPLORE MORE STAYS',
                path: STAY_PATH,
            }}
            button2={{
                label: 'Back to home',
                path: HOME_PATH,
            }}
        />
    )
}

export default SuccessPropertyInquiry
