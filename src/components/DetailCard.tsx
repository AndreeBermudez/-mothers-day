import type { ReactNode } from 'react';
import stickerRosas from '../assets/sticker-rosas.png';

type DetailCardProps = {
	eyebrow?: string;
	title: string;
	description?: string;
	items?: string[];
	footer?: ReactNode;
};

export function DetailCard({ eyebrow, title, description, items, footer }: DetailCardProps) {
	return (
		<article className='detail-card group w-full text-left'>
			<img
				src={stickerRosas}
				alt=''
				aria-hidden='true'
				className='detail-card-sticker'
				loading='lazy'
			/>
			<div className='detail-card-inner'>
				{eyebrow ? <p className='detail-card-eyebrow'>{eyebrow}</p> : null}
				<h3 className='detail-card-title'>{title}</h3>
				{description ? <p className='detail-card-description'>{description}</p> : null}

				{items?.length ? (
					<ul className='detail-card-list'>
						{items.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
				) : null}

				{footer ? <div className='detail-card-footer'>{footer}</div> : null}
			</div>
		</article>
	);
}
