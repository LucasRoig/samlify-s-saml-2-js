import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <div>
        <Link href="/api/login/saml2js">Login with SAML 2 JS</Link>
      </div>
      <div>
        <Link href="/api/login/samlify">Login with SAMLify</Link>
      </div>
    </div>
  );
}
