"use client"

import { useState } from "react"
import { LoginBlock, SignupBlock } from "@aetherstack/blocks"

export function AuthPreview({ signup = false }: { signup?: boolean }) {
  const [validated, setValidated] = useState(false)
  const shared = {
    appName: "Acme",
    tagline: "Demo only. Use sample details.",
    className: "min-h-0 p-0 sm:p-4",
    onSubmit: () => setValidated(true),
  }
  return (
    <div className="w-full min-w-0" onInput={() => setValidated(false)}>
      {signup ? (
        <SignupBlock
          {...shared}
          signInHref="/blocks/login-block/"
          termsHref="#terms-link"
          privacyHref="#privacy-link"
        />
      ) : (
        <LoginBlock
          {...shared}
          signUpHref="/blocks/signup-block/"
          forgotPasswordHref="#password-link"
        />
      )}
      <p role="status" className="text-muted-foreground text-center text-sm empty:hidden">
        {validated &&
          "Validation passed. This demo does not send your details or access an account."}
      </p>
      {(signup
        ? [
            ["terms-link", "Terms of service", "termsHref"],
            ["privacy-link", "Privacy policy", "privacyHref"],
          ]
        : [["password-link", "Password reset", "forgotPasswordHref"]]
      ).map(([id, title, prop]) => (
        <p
          key={id}
          id={id}
          tabIndex={-1}
          className="bg-muted text-foreground mt-3 hidden scroll-mt-24 rounded-md p-4 text-sm target:block"
        >
          <strong>{title}</strong> · Set <code>{prop}</code> to the corresponding page in your app.
          This preview has no account service.
        </p>
      ))}
    </div>
  )
}
