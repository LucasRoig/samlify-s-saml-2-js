import { NextResponse } from "next/server";
import { IdentityProvider, ServiceProvider } from "samlify";
import fs from "node:fs";

const sp = ServiceProvider({
    entityID: "saml-client",
    assertionConsumerService: [
        {
            Binding: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST",
            Location: `http://localhost:3000`,
        },
    ],
    singleLogoutService: [
        {
            Binding: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST",
            Location: `http://localhost:3000`,
        },
    ],
});

const idp = IdentityProvider({
    entityID: "http://localhost:8080/realms/test",
    wantAuthnRequestsSigned: false,
    singleSignOnService: [
        {
            Binding: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect",
            Location: "http://localhost:8080/realms/test/protocol/saml",
        },
    ],
    singleLogoutService: [
        {
            Binding: "urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect",
            Location: "http://localhost:8080/realms/test/protocol/saml",
        },
    ],
    signingCert: fs.readFileSync(`certificates/idp-cert.pem`).toString(),
});

export const GET = () => {
    const loginRequest = sp.createLoginRequest(idp);
    return NextResponse.redirect(loginRequest.context);
};