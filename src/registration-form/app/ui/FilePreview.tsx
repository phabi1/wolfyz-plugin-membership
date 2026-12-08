import { __ } from "@wordpress/i18n";
import { TEXT_DOMAIN } from "../utils";

/** Name of an uploaded file (stored as <campaign>/<type>/<random>-<name>). */
export function FilePreview({ file }: { file: string | null }) {
  if (!file) {
    return <>{__("No file selected", TEXT_DOMAIN)}</>;
  }

  return <span className="wm-file-name">{file.split("/").pop() || file}</span>;
}
