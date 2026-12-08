import { __ } from "@wordpress/i18n";
import App from "./app/App";
import { Alert } from "./app/ui/Alert";
import { createRoot } from "react-dom/client";

const TEXT_DOMAIN = "wolf-membership";

document
  .querySelectorAll(".wp-block-wolf-membership-registration-form")
  .forEach((element) => {
    const searchParams = new URLSearchParams(window.location.search);
    // The campaign of the link wins over the one chosen in the block.
    const campaignId =
      searchParams.get("campaign_id") || element.dataset.campaignId || null;
    const requestId = searchParams.get("request_id");
    const token = searchParams.get("token");

    const root = createRoot(element);

    root.render(
      campaignId ? (
        <App campaignId={campaignId} requestId={requestId} token={token} />
      ) : (
        <Alert severity="info">
          {__("Registrations are not open at the moment.", TEXT_DOMAIN)}
        </Alert>
      ),
    );
  });
