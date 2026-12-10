import { IconInfo } from '@/page/propertyVariant/component/PropertyVariantIcons'

// Info estimasi pembayaran (blok hijau muda) di card booking & payment.
// Style disamakan dengan blok di PropertyVariantBookingBookeasy.
const BookingPayInfo = ({ amount }: { amount: string }) => (
    <div
        className="hstack gap-2 align-items-start"
        style={{
            background: 'rgba(0, 167, 156, 0.2)',
            borderRadius: '12px',
            padding: '1.3rem 1.3rem',
        }}>
        <div>
            <IconInfo />
        </div>
        <p className="m-0 fs-14 color-555">
            You&#39;ll pay <span className="fw-600">{amount}</span>. The price
            displayed is an estimation based on the current exchange rate. The
            amount you&#39;ll pay may change based on the exchange rate at the
            moment of the final payment.
        </p>
    </div>
)

export default BookingPayInfo
