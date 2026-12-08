import { TEXT_DOMAIN } from "../../utils";
import { useMemo, useState } from "react";
import { __ } from "@wordpress/i18n";

export function UploadField({ file, url, type, onChange }: {
    file: string | null,
    url: string,
    /** Document type: the file is stored as <campaign id>/<type>/<random>-<name> */
    type?: string,
    onChange: (file: string | null) => void
}) {

    const filename = useMemo(() => {
        if (!file) {
            return null;
        }
        return file.split('/').pop() || file;
    }, [file]);


    const [uploading, setUploading] = useState(false);
    const [removing, setRemoving] = useState(false);
    const [previewing, setPreviewing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handlePreviewFile = () => {
        if (!file) {
            return;
        }
        setPreviewing(true);
        fetch(url + '?file=' + encodeURIComponent(file), {
            method: 'GET',
        }).then((response) => response.json())
            .then((data) => {
                if (data.success && data.url) {
                    window.open(data.url, "_blank", "noopener,noreferrer");
                }
            }).finally(() => {
                setPreviewing(false);
            });
    };

    const handleRemoveFile = () => {
        setRemoving(true);
        fetch(url, {
            method: "DELETE",
            body: JSON.stringify({ file }),
            headers: {
                "Content-Type": "application/json",
            },
        })
            .then((response) => response.json())
            .then((data) => {
                return fetch(data.url, {
                    method: "DELETE",
                    body: JSON.stringify({ file }),
                }).then((response) => response.json());
            })
            .then((data) => {
                if (!data.success) {
                    console.error("File removal failed:", data.error);
                }
            })
            .catch((error) => {
                console.error("File removal error:", error);
            }).finally(() => {
                setRemoving(false);
                onChange(null);
            });

    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {

        // Upload file
        setUploading(true);
        setError(null);

        const file = event.target.files ? event.target.files[0] : null;

        if (!file) {
            setUploading(false);
            return;
        }

        fetch(url, {
            method: "POST",
            body: JSON.stringify({
                file: file.name,
                mime_type: file.type,
                type,
            }),
            headers: {
                "Content-Type": "application/json",
            },
        }).then((response) => response.json())
            .then((data) => {
                // Upload the file to the presigned URL provided by the server into binary format
                return fetch(data.url, {
                    method: "PUT",
                    headers: {
                        "Content-Type": file.type,
                    },
                    body: file,
                }).then((response) => response.json())
            })
            .then((data) => {
                setUploading(false);
                onChange(data.uri);
            })
            .catch((error) => {
                setUploading(false);
                onChange(null);
                setError(__("The file could not be uploaded.", TEXT_DOMAIN));
                console.error("File upload error:", error);
            });

        const selectedFile = event.target.files ? event.target.files[0] : null;
        onChange(selectedFile ? selectedFile.name : null);
    };

    const inputId = useMemo(() => `wm-upload-${Math.random().toString(36).slice(2)}`, []);

    return (
        <div className="custom-upload">
            <input
                id={inputId}
                className="custom-upload-input"
                type="file"
                onChange={handleFileChange}
                disabled={uploading || removing}
            />
            <div className="custom-upload-actions">
                {file && !uploading ? (
                    <>
                        <button
                            type="button"
                            className="custom-upload-link"
                            disabled={previewing || removing}
                            onClick={handlePreviewFile}
                        >
                            {__("Preview", TEXT_DOMAIN)}
                        </button>
                        <button
                            type="button"
                            className="custom-upload-button"
                            disabled={removing}
                            onClick={handleRemoveFile}
                        >
                            {removing ? __("Removing...", TEXT_DOMAIN) : __("Remove", TEXT_DOMAIN)}
                        </button>
                    </>
                ) : (
                    <label
                        htmlFor={inputId}
                        className="custom-upload-button"
                        aria-disabled={uploading}
                    >
                        {uploading ? __("Uploading...", TEXT_DOMAIN) : __("Upload", TEXT_DOMAIN)}
                    </label>
                )}
            </div>
            {filename && !uploading && <p className="custom-upload-filename">{filename}</p>}
            {error && <p className="field-error">{error}</p>}
        </div>
    );
}
