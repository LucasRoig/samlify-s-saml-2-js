import { IdentityProvider, ServiceProvider } from "saml2-js";
import fs from "node:fs";
import { NextApiRequest, NextApiResponse } from "next";
import { NextRequest, NextResponse } from "next/server";

console.log(fs.readFileSync(`certificates/sp-private.key`).toString())
const serviceProvider = new ServiceProvider({
    entity_id: "saml-client",
    private_key: fs.readFileSync(`certificates/sp-private.key`).toString(),
    certificate: fs.readFileSync(`certificates/sp-public.key`).toString(),
    assert_endpoint: `http://localhost:3000`,
    allow_unencrypted_assertion: true,
    sign_get_request: true,
    //   force_authn: SAML_FORCE_AUTHN,
});

const identityProvider = new IdentityProvider({
    sso_login_url: "http://localhost:8080/realms/test/protocol/saml",
    sso_logout_url: "http://localhost:8080/realms/test/protocol/saml",
    certificates: [fs.readFileSync(`certificates/idp-cert.pem`).toString()],
    sign_get_request: true,
    //   force_authn: SAML_FORCE_AUTHN,
});

export async function GET(req: NextRequest, res: NextResponse) {
    const createLoginRequestUrl = (idp: IdentityProvider, options = {}) =>
        new Promise<string>((resolve, reject) => {
            serviceProvider.create_login_request_url(idp, options, (error, loginUrl) => {
                if (error) {
                    reject(error);
                }
                resolve(loginUrl);
            });
        });

    const loginUrl = await createLoginRequestUrl(identityProvider);
    return NextResponse.redirect(loginUrl);
}