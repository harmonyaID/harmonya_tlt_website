import { Fragment } from 'react'
import RenderHtml from '@/component/general/RenderHtml'

const BoatTransferCustomInfo = ({ info }: { info: any }) => {
    const customInformations = info?.customInformations ?? []
    const lastInfo = customInformations.at(-1)

    return (
        <table className="custom-table table">
            <thead>
                <tr>
                    <th>{info?.name}</th>
                </tr>
            </thead>

            <tbody>
                {customInformations.slice(0, -1).map((vm, index) => (
                    <Fragment key={vm.id ?? index}>
                        <tr>
                            <td>
                                <p className="fw-semibold text-uppercase">
                                    {vm.name}
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <RenderHtml html={vm.value} />
                            </td>
                        </tr>
                    </Fragment>
                ))}

                {lastInfo && (
                    <tr>
                        <td>
                            <div className="fs-12">
                                <RenderHtml html={lastInfo.value} />
                            </div>
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    )
}

export default BoatTransferCustomInfo
