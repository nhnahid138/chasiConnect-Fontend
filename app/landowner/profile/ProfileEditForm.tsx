"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button, ErrorState, Input, Textarea } from "@/components/ui"
import { useApiClient } from "@/lib/api-client"

export type LandownerProfile = {
    id: number,
    address: string,
    occupation: string | null,
    bio: string | null,
}

export type FormData = {
    address: string,
    occupation: string,
    bio: string,
}

export type ErrorData = {
    address?: string,
    occupation?: string,
    bio?: string,
}

export default function ProfileEditForm({ profile }: { profile: LandownerProfile }) {

    const [formData, setFormData] = useState<FormData>({
        address: profile.address,
        occupation: profile.occupation || "",
        bio: profile.bio || "",
    })

    const [errorData, setErrorData] = useState<ErrorData>({})
    const [successMsg, setSuccessMsg] = useState<string>("")
    const [errorMsg, setErrorMsg] = useState<string>("")
    const [loading, setLoading] = useState<boolean>(false)

    const router = useRouter()
    const { request } = useApiClient()

    const Validate = () => {

        const errorObj: ErrorData = {}

        if (formData.address.trim().length == 0) {
            errorObj.address = "address requires"
        }
        else if (formData.address.trim().length > 100) {
            errorObj.address = "address cannot be greater than 100 char"
        }

        if (formData.occupation.trim().length > 150) {
            errorObj.occupation = "occupation cannot be greater than 150 char"
        }

        if (formData.bio.trim().length > 500) {
            errorObj.bio = "bio cannot be greater than 500 char"
        }

        setErrorData(errorObj)

        return Object.keys(errorObj).length === 0;
    }

    const passData = async () => {
        setLoading(true)
        setSuccessMsg("")
        setErrorMsg("")

        try {
            const response = await request(`landowner-profiles/${profile.id}`, {
                method: "PATCH",
                body: JSON.stringify(formData)
            })
            console.log(response.data)
            setSuccessMsg("Profile updated.")
            router.refresh()
        }
        catch (error) {
            setErrorMsg(error instanceof Error ? error.message : "Could not update the profile.")
        }

        setLoading(false)
    }

    return (
        <form className="flex flex-col gap-4" noValidate onSubmit={(e) => {
            e.preventDefault()

            if (Validate()) {
                passData()
            }
        }}>

            <Input label="Address" type="text" id="address" value={formData.address} error={errorData.address} onChange={(e) => {
                setFormData(
                    {
                        ...formData,
                        address: e.target.value
                    }
                )
            }} />

            <Input label="Occupation (optional)" type="text" id="occupation" value={formData.occupation} error={errorData.occupation} onChange={(e) => {
                setFormData(
                    {
                        ...formData,
                        occupation: e.target.value
                    }
                )
            }} />

            <Textarea label="About you (optional)" id="bio" value={formData.bio} error={errorData.bio} onChange={(e) => {
                setFormData(
                    {
                        ...formData,
                        bio: e.target.value
                    }
                )
            }} />

            {
                (errorMsg) ? (<ErrorState message={errorMsg} />) : ("")
            }

            {
                (successMsg) ? (<p role="status" className="font-semibold text-deep">{successMsg}</p>) : ("")
            }

            <div className="flex flex-wrap gap-3">
                <Button type="submit" loading={loading}>Save changes</Button>
            </div>
        </form>
    )
}