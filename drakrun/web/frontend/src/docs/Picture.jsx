import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faUpRightAndDownLeftFromCenter,
    faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { IMAGES, imageUrl } from "./images.js";

/** A console screenshot with its caption; click it for the full size. */
export function Picture({ name, caption, alt, eager = false }) {
    const dialog = useRef(null);
    const [width, height] = IMAGES[name] || [];
    const url = imageUrl(name);
    return (
        <figure className="chimera-picture">
            <button
                type="button"
                className="chimera-picture__open"
                aria-label={`Enlarge: ${alt}`}
                onClick={() => dialog.current?.showModal?.()}
            >
                <img
                    src={url}
                    alt={alt}
                    width={width}
                    height={height}
                    loading={eager ? "eager" : "lazy"}
                />
                <span className="chimera-picture__hint" aria-hidden="true">
                    <FontAwesomeIcon icon={faUpRightAndDownLeftFromCenter} />
                </span>
            </button>
            {caption ? <figcaption>{caption}</figcaption> : null}
            <dialog
                ref={dialog}
                className="chimera-lightbox"
                aria-label={alt}
                onClick={() => dialog.current?.close?.()}
            >
                <button type="button" aria-label="Close the picture">
                    <FontAwesomeIcon icon={faXmark} />
                </button>
                <img src={url} alt={alt} loading="lazy" />
            </dialog>
        </figure>
    );
}
