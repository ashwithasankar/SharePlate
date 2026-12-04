import { weeklyMeals } from '../data/dashboardData.js'

export default function WeeklyImpactChart() {
  const chartDescription = `Bar chart showing daily meals rescued from Monday to Sunday: ${weeklyMeals.map(({ day, value }) => `${day} ${value}`).join(', ')}`

  return <section className="dashboard-panel impact-chart-panel" id="impact-chart" aria-labelledby="weekly-impact-title">
    <div className="panel-heading chart-panel-heading"><div><h2 id="weekly-impact-title">Weekly Meals Rescued</h2><p>312 meals shared across the past 7 days</p></div><span className="chart-change"><span aria-hidden="true">↗</span> +18% vs last week</span></div>
    <div className="weekly-chart" role="img" aria-label={chartDescription}>
      {weeklyMeals.map((day) => <div className="chart-day" key={day.day}><span className="chart-value">{day.value}</span><span className={`chart-bar bar-${day.tone}`} style={{ height: `${(day.value / 64) * 100}%` }} /><span className="chart-day-label">{day.day}</span></div>)}
    </div>
  </section>
}
