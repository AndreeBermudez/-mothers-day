import {useEffect, useRef, useState} from 'react';
import './App.css';
import rosasGif from './assets/rosas.gif';
import {DetailCard} from './components/DetailCard';
import {cards} from './data/data-card';

function formatLongDate(date: Date) {
	return new Intl.DateTimeFormat('es-ES', {
		weekday: 'long',
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	}).format(date);
}

function App() {
	const [showSurprise, setShowSurprise] = useState(false);
	const surpriseRef = useRef<HTMLDivElement | null>(null);

	const todayLabel = formatLongDate(new Date());

	useEffect(() => {
		if (!showSurprise) return;
		surpriseRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
	}, [showSurprise]);

	return (
		<main className='min-h-screen bg-linear-to-br from-orange-50 via-rose-100 to-pink-100 overflow-hidden'>
			<section className='content relative min-h-screen px-6 py-10 text-center'>
				<span className='decor decor-1'>♡</span>
				<span className='decor decor-2'>♡</span>
				<span className='decor decor-3'>✦</span>

				<h1 className='titulo text-5xl xs:text-6xl md:text-7xl'>Para la mejor mamá del mundo</h1>

				<div className='meta-row mt-5 flex flex-col sm:flex-row items-center'>
					<span className='meta-chip'>Hecho con amor</span>
					<div className='flex items-center gap-1.5'>
						<span className='meta-dot hidden sm:block' aria-hidden='true' />
						<span className='meta-chip capitalize'>{todayLabel}</span>
					</div>
				</div>

				<p className='subtitulo mt-4 max-w-2xl'>
					Un pequeño regalo hecho con amor, para recordarte lo importante que eres para mí.
				</p>

				<div className='rosa-container mt-8'>
					<img src={rosasGif} alt='Rosas rosadas floreciendo' className='rosa' />
				</div>

				<div className='mensaje-card mt-6'>
					<p>
						Gracias por tu amor, tu paciencia y por estar siempre a mi lado cuando más te necesité. Esta página es
						solo una pequeña forma de decirte cuánto te quiero.
					</p>
				</div>

				<button className='boton-sorpresa mt-8' onClick={() => setShowSurprise((v) => !v)}>
					{showSurprise ? 'Ocultar sorpresa' : 'Ver mi sorpresa'}
				</button>

				<div
					ref={surpriseRef}
					className={
						showSurprise ? 'surprise mt-10 w-full max-w-5xl' : 'surprise surprise-hidden mt-10 w-full max-w-5xl'
					}
					aria-hidden={!showSurprise}>
					<h1 className='surprise-title mt-10 text-4xl md:text-5xl'>
						Dedicatoria para mi mamá, Dévora Milagros Porras Coral
					</h1>
					<p className='surprise-subtitle mt-3'>
						Las palabras faltan para expresar todo lo que siento por tí mami, en cada una de estas cartas existe
						un mensaje especial que espero te guste.
					</p>

					<div className='cards-grid mt-7'>
						{cards.map((card) => (
							<DetailCard
								key={card.title}
								eyebrow={card.eyebrow}
								title={card.title}
								description={card.description}
								items={card.items}
								footer={card.footer}
							/>
						))}
					</div>

					<div className='cierre mt-7'>
						<p>Si hoy no te lo dije suficiente: gracias por ser mi mamá. Te amo con todo mi corazón.</p>
						<span className='cierre-firma'>— Tu hijo Harold 🩵</span>
					</div>
				</div>
			</section>
		</main>
	);
}

export default App;
