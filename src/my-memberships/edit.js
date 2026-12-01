import { __ } from '@wordpress/i18n';
import { useBlockProps } from '@wordpress/block-editor';

/**
 * Server-rendered for the signed-in user: the editor only shows a placeholder.
 */
export default function Edit() {
	return (
		<div { ...useBlockProps() }>
			<p>
				{ __(
					"Mes adhésions : les demandes d'adhésion de l'utilisateur connecté s'afficheront ici.",
					'wolf-membership'
				) }
			</p>
		</div>
	);
}
