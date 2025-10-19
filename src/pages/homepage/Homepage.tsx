import { Box, Button, Container, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Styles from '../viewReschedules/styles';

export default function Homepage() {
	const navigate = useNavigate();
	return (
		<>

			<iframe src="/index.html" style={{ width: '100vw', height:'100vh', border:'none', outline:'none'}}></iframe>
				
		</>
	);
}
