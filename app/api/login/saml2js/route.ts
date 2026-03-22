import { IdentityProvider, ServiceProvider } from "saml2-js";
import fs from "node:fs";
import { NextApiRequest, NextApiResponse } from "next";
import { NextRequest, NextResponse } from "next/server";

const serviceProvider = new ServiceProvider({
    entity_id: "saml-client",
    private_key: "",
    certificate: "",
    //   private_key: fs.readFileSync(`${SAML_CERTIFICATE_DIRECTORY}/key.pem`).toString(),
    //   certificate: fs.readFileSync(`${SAML_CERTIFICATE_DIRECTORY}/cert.pem`).toString(),
    assert_endpoint: `http://localhost:3000`,
    allow_unencrypted_assertion: true,
    sign_get_request: false,
    //   force_authn: SAML_FORCE_AUTHN,
});

const identityProvider = new IdentityProvider({
    sso_login_url: "http://localhost:8080/realms/test/protocol/saml",
    sso_logout_url: "http://localhost:8080/realms/test/protocol/saml",
    certificates: [fs.readFileSync(`certificates/idp-cert.pem`).toString()],
    sign_get_request: false,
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