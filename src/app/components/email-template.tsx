interface EmailTemplateProps {
  firstName: string;
  resetUrl: string;
}

export function EmailTemplate({
  firstName,
  resetUrl,
}: EmailTemplateProps) {
  return (
    <div>
      <h1>Hello, {firstName}!</h1>

      <p>
        You requested to reset your GreenBasket password.
      </p>

      <p>
        Click the button below to reset your password.
      </p>

      <a href={resetUrl}>
        Reset Password
      </a>

      <p>
        If you did not request this, please ignore this email.
      </p>
    </div>
  );
}