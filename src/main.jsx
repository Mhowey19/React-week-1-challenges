import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import VeryEasy from './veryEasy.jsx';

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<VeryEasy />
	</StrictMode>
);
