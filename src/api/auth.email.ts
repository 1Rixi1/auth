import {api} from "./client.ts";


export const authEmail = (email: string) => {

    return api.post('/auth/email/start', {email})

}
