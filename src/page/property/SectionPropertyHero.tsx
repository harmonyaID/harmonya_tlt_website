'use client'

import Image from 'next/image'
import { BtnLinkPrimary, BtnPrimary } from '@/component/general/Button'
import { imgLandscapeConfig } from '@/config/urlImage.config'
import FormRangeDatepicker from '@/component/form/FormRangeDatepicker'
import FormWrap from '@/component/wrapping/Form.wrap'
import { WrapFormContext } from '@/context/Form.Context'
import usePropertyHeroSearch from '@/page/property/hook/usePropertyHeroSearch'
import PropertyFormSelectTreeOption from '@/page/property/component/PropertyFormSelectColection'
import ValidImage from '@/component/general/ValidImage'

const SectionPropertyHero = ({ content = {} }: { content?: any | {} }) => {
    const { formSearch, prefillKey, _handleChange, _handleSearch } =
        usePropertyHeroSearch()

    return (
        <>
            <section className="section-hero-general section-home-hero bg-green-800">
                <div className="general-hero-full-screen">
                    <ValidImage
                        src={content.backgroundImage}
                        fallbackSrc={imgLandscapeConfig()}
                        // className="object-fit-cover w-100 h-100"
                        className="h-100 banner-image"
                        alt="The lembongan traveller villa bali"
                        fill
                    />
                </div>

                {/*Title*/}
                <div className="container content-hero-position-defaultP content-hero-data-text-center text-center z-1">
                    <div className="row justify-content-center">
                        <div className="col-lg-12 text-white">
                            <div
                                className="wp-font-tt-drugs wp-fw-300 fs-md-48 fs-32 home-hero-title"
                                dangerouslySetInnerHTML={{
                                    __html: content?.content || '',
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/*Search*/}
                <div className="container content-hero-position-bottom z-1">
                    <div className="row justify-content-center">
                        <div className="col-lg-9">
                            <div className="content-hero-search-cardP bg-white py-3 px-4 rounded-3">
                                <FormWrap
                                    actions={{ handleSubmit: _handleSearch }}>
                                    <WrapFormContext
                                        formRequest={formSearch}
                                        actions={{ change: _handleChange }}>
                                        <div className="row align-items-end g-3">
                                            <div className="col-md">
                                                <div className="">
                                                    <label
                                                        htmlFor="inputDates"
                                                        className="form-label font-tt-drugs fw-500">
                                                        {content.searchLabelDates ||
                                                            'DATES'}
                                                    </label>
                                                    {/*<input*/}
                                                    {/*    type="text"*/}
                                                    {/*    className="form-control form-transparent-underline-black"*/}
                                                    {/*    id="inputDates"*/}
                                                    {/*    placeholder="e.g check-in → check-out"*/}
                                                    {/*/>*/}

                                                    <FormRangeDatepicker
                                                        // remount saat form diisi otomatis dari state search
                                                        key={prefillKey}
                                                        value={{
                                                            fromDate:
                                                                formSearch.fromDate,
                                                            toDate: formSearch.toDate,
                                                        }}
                                                        className="form-property"
                                                        id="inputDates"
                                                        config={{
                                                            format: 'dd M yyyy',
                                                            // tanggal yang sudah lewat tidak bisa dipilih
                                                            minDate: new Date(
                                                                new Date().setHours(
                                                                    0,
                                                                    0,
                                                                    0,
                                                                    0,
                                                                ),
                                                            ),
                                                        }}
                                                        isIconArrow
                                                        placeholderFrom="Check-In"
                                                        placeholderTo="Check-Out"
                                                        startName="fromDate"
                                                        endName="toDate"
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-md">
                                                <div className="">
                                                    <label
                                                        htmlFor="inputGues"
                                                        className="form-label font-tt-drugs fw-500">
                                                        {content.searchLabelGuest ||
                                                            'COLLECTIONS'}
                                                    </label>
                                                    <input
                                                        type="number"
                                                        min={1}
                                                        inputMode="numeric"
                                                        className="form-control form-transparent-underline-black"
                                                        id="inputGues"
                                                        name="guest"
                                                        placeholder="e.g 2 Adults, 0 Children"
                                                        value={formSearch.guest}
                                                        onChange={(e) =>
                                                            _handleChange(
                                                                'guest',
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-md">
                                                <div className="">
                                                    <label
                                                        htmlFor="selectCollction"
                                                        className="form-label font-tt-drugs fw-500">
                                                        COLLECTIONS
                                                    </label>
                                                    {/*<select*/}
                                                    {/*    name=""*/}
                                                    {/*    id="selectCollction"*/}
                                                    {/*    className="form-control form-transparent-underline-black">*/}
                                                    {/*    <option value="">*/}
                                                    {/*        {content?.searchPlaceholderCollection ||*/}
                                                    {/*            'e.g Choose your preferences'}*/}
                                                    {/*    </option>*/}
                                                    {/*</select>*/}

                                                    <PropertyFormSelectTreeOption
                                                        name="typeId"
                                                        classNameSelect="form-control form-transparent-underline-black"
                                                        placeholder={
                                                            content?.searchPlaceholderCollection ||
                                                            'Collection'
                                                        }
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-md-auto">
                                                <BtnPrimary
                                                    type="button"
                                                    handle={_handleSearch}
                                                    className="rounded-pill home-hero-search-btn">
                                                    {content?.buttonText ||
                                                        'SEARCH'}
                                                </BtnPrimary>
                                            </div>
                                        </div>
                                    </WrapFormContext>
                                </FormWrap>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default SectionPropertyHero
