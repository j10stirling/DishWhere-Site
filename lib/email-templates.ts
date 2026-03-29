export function waitlistEmailHtml(email: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>You're on the DishWhere waitlist</title>
</head>
<body style="margin:0;padding:0;background:#f9f6f2;font-family:'DM Sans',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f6f2;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #ede8e3;">

          <!-- Header -->
          <tr>
            <td style="padding:36px 40px 28px;border-bottom:1px solid #ede8e3;">
              <p style="margin:0;font-size:26px;font-weight:400;letter-spacing:-0.02em;color:#1a1a1a;">
                Dish<span style="color:#D85A30;font-style:italic;">Where</span>
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:36px 40px 28px;">
              <p style="margin:0 0 16px;font-size:22px;font-weight:500;color:#1a1a1a;line-height:1.3;">
                You're on the list.
              </p>
              <p style="margin:0 0 20px;font-size:15px;color:#666;line-height:1.65;">
                Thanks for joining the DishWhere waitlist. We'll send you one email when we're ready to launch — no spam, no updates, just the launch notification.
              </p>
              <p style="margin:0 0 8px;font-size:15px;color:#666;line-height:1.65;">
                DishWhere is a dish-first restaurant discovery app. Find what to eat, not just where to go. Rate individual dishes. See what your friends are actually ordering.
              </p>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:0 40px;">
              <div style="height:1px;background:#ede8e3;"></div>
            </td>
          </tr>

          <!-- Feature pills -->
          <tr>
            <td style="padding:28px 40px;">
              <p style="margin:0 0 14px;font-size:11px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;color:#999;">What to expect</p>
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:4px 0;">
                    <span style="display:inline-block;background:#FAECE7;color:#993C1D;font-size:12px;font-weight:500;padding:4px 12px;border-radius:100px;">Find by dish</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:4px 0;">
                    <span style="display:inline-block;background:#FAECE7;color:#993C1D;font-size:12px;font-weight:500;padding:4px 12px;border-radius:100px;">Rate what you ate</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:4px 0;">
                    <span style="display:inline-block;background:#FAECE7;color:#993C1D;font-size:12px;font-weight:500;padding:4px 12px;border-radius:100px;">Follow friends' taste</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 40px 36px;border-top:1px solid #ede8e3;">
              <p style="margin:0;font-size:12px;color:#bbb;line-height:1.6;">
                You signed up with ${email}. If this wasn't you, you can ignore this email.<br/>
                &copy; ${new Date().getFullYear()} DishWhere &mdash; dishwhere.app
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export function waitlistEmailText(email: string): string {
  return `You're on the DishWhere waitlist.

Thanks for signing up. We'll send one email when we launch — no spam, just the launch notification.

DishWhere is a dish-first restaurant discovery app. Find what to eat, not just where to go. Rate individual dishes. See what your friends are actually ordering.

You signed up with ${email}.
© ${new Date().getFullYear()} DishWhere — dishwhere.app`
}
