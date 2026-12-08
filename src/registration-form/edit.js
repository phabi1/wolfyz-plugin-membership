import { InspectorControls, useBlockProps } from "@wordpress/block-editor";
import { PanelBody, TextControl } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import "./editor.scss";

export default function Edit({ attributes, setAttributes }) {
  const { campaignId } = attributes;

  return (
    <>
      <InspectorControls>
        <PanelBody title={__("Campaign", "wolf-membership")}>
          <TextControl
            __nextHasNoMarginBottom
            type="number"
            min={1}
            label={__("Campaign ID", "wolf-membership")}
            help={__(
              "Campaign whose registration form is shown. A campaign_id in the link takes precedence.",
              "wolf-membership",
            )}
            value={campaignId ?? ""}
            onChange={(value) =>
              setAttributes({
                campaignId: value === "" ? null : Number(value),
              })
            }
          />
        </PanelBody>
      </InspectorControls>
      <div {...useBlockProps()}>
        <p>{__("Registration Campaign Form", "wolf-membership")}</p>
        <p>
          {campaignId
            ? `${__("Campaign ID", "wolf-membership")} : ${campaignId}`
            : __("No campaign chosen", "wolf-membership")}
        </p>
      </div>
    </>
  );
}
