'use client'
import PropertyVariantMain from '@/page/propertyVariant/PropertyVariantMain'
import PropertyLoadingList from '@/page/property/component/PropertyLoadingList'
import usePropertySearchState from '@/hook/usePropertySearchState.hook'

// Membaca filter hero search dari state (sessionStorage), bukan query URL.
const PropertyVariantResult = () => {
    const { state, isReady } = usePropertySearchState()

    // tunggu state terbaca di client -> hindari fetch list default lalu fetch ulang
    if (!isReady) {
        return (
            <section className="section-space-small">
                <div className="container">
                    <PropertyLoadingList />
                </div>
            </section>
        )
    }

    const query = state
        ? {
              checkIn: state.checkIn || '',
              checkOut: state.checkOut || '',
              guests: state.guests ? String(state.guests) : '',
              // multi collection -> "1,2" (dikirim sebagai tagIds)
              tagId: state.tagId ? String(state.tagId) : '',
          }
        : {}

    // key: search baru -> list di-remount & kembali ke halaman 1
    return (
        <PropertyVariantMain
            key={state?.searchedAt || 'default'}
            query={query}
        />
    )
}

export default PropertyVariantResult
