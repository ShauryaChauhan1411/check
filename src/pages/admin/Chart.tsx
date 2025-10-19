import { Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import Loader from '../../components/loader/Loader';
import theme from '../../context/theme';
import useAttendanceHistory from '../../store/attendanceHistory/useAttendanceHistory';

export default function Chart() {
	const [data] = useAttendanceHistory();
	const navigate = useNavigate()

	function handleClick(event:unknown, payload: unknown) {
		navigate(`/dashboard/attendance/view/${(payload as {payload:{dateString:string}}).payload.dateString}`)
	}

	return (
		<>
			<div className='attchart'>
				<Typography sx={{ position: 'sticky', left: 0, fontWeight: 400, fontSize: '2rem', my: 2 }}>Previous Records</Typography>
				<LineChart
					data={[{x: 6.8, y:112}, {x: 6.2, y:130}, {x: 7.1, y:167}, {x: 6.6, y:102}, {x: 7.2, y:136}, {x: 6, y:118}, {x: 7, y:128}, {x: 6, y:140}, {x: 5.9, y:8}, {x: 7.8, y:8}, {x: 7.1, y:8}, {x: 6, y:8}, {x: 7.3, y:8}, {x: 6.3, y:8}, {x: 8, y:8}, {x: 8.2, y:8}, {x: 9.1, y:8}, {x: 6.8, y:8}, {x: 6, y:8}, {x: 7, y:8}, {x: 7.9, y:8}, {x: 8, y:8}, {x: 6, y:8}, ].map(a => {
						const date = new Date(a.x)
						return {
							'PH': a.x,
							name: `${date.getDate()} ${date.toLocaleString('default', { month: 'long' })}`,
							'TDS-ppm': a.y,
							dateString: `${date.getMonth() + 1}-${date.getDate()}-${date.getFullYear()}`,
						};
					})}
					width={900}
					height={300}
					margin={{ top: 5, right: 40, bottom: 5, left: 0 }}
				>
					<CartesianGrid stroke='#eeeeee44' strokeDasharray='2 4' />
					<XAxis dataKey='name' />
					<YAxis />
					<Line
						activeDot={{ onClick: handleClick }}
						type='monotone'
						isAnimationActive={false}
						strokeWidth={2}
						dataKey='PH'
						stroke='hotpink'
					/>

					<Line
						type='monotone'
						activeDot={{ onClick: handleClick }}
						isAnimationActive={false}
						strokeWidth={3}
						dataKey='TDS-ppm-'
						stroke={theme.primary}
					/>
					<Tooltip contentStyle={{ backgroundColor: theme.blurbg2, fontWeight: 600 }} />
				</LineChart>

				<LineChart
					data={[{x: 6.8, y:112}, {x: 6.2, y:130}, {x: 7.1, y:167}, {x: 6.6, y:102}, {x: 7.2, y:136}, {x: 6, y:118}, {x: 7, y:128}, {x: 6, y:140}, {x: 5.9, y:99}, {x: 7.8, y:148}, {x: 7.1, y:123}, {x: 6, y:131}, {x: 7.3, y:121}, {x: 6.3, y:138}, {x: 8, y:118}, {x: 8.2, y:95}, {x: 9.1, y:133}, {x: 6.8, y:160}, {x: 6, y:148}, {x: 7, y:118}, {x: 7.9, y:128}, {x: 8, y:108}, {x: 6, y:158}, ].map(a => {
						const date = new Date(a.x)
						return {
							'PH': a.x,
							name: `${date.getDate()} ${date.toLocaleString('default', { month: 'long' })}`,
							'TDS-ppm': a.y,
							dateString: `${date.getMonth() + 1}-${date.getDate()}-${date.getFullYear()}`,
						};
					})}
					width={900}
					height={300}
					margin={{ top: 5, right: 40, bottom: 5, left: 0 }}
				>
					<CartesianGrid stroke='#eeeeee44' strokeDasharray='2 4' />
					<XAxis dataKey='name' />
					<YAxis />
					<Line
						activeDot={{ onClick: handleClick }}
						type='monotone'
						isAnimationActive={false}
						strokeWidth={2}
						dataKey='TDS-ppm'
						stroke={theme.primary}
					/>

					
					<Tooltip contentStyle={{ backgroundColor: theme.blurbg2, fontWeight: 600 }} />
				</LineChart>
			</div>
		</>
	);
}