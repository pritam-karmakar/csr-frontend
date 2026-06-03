import React from 'react';
import Highcharts from 'highcharts';
import { Card, CardBody, CardTitle } from 'reactstrap';
import HighchartsReact from 'highcharts-react-official';
import '../../assets/scss/components/_ChartSkeleton.scss';

const ChartSkeleton = ({ type }) => (
  <div className="chart-skeleton">
    {Array.from({ length: 10 }).map((_, index) => (
      <div key={index} className="shimmer-line"></div>
    ))}
  </div>
);

const ChartCard = ({ title, chartOptions, isLoading = false, chartType }) => (
  <Card 
    className="custom-card shadow-lg"
  >
    <CardBody className="custom-card-body">
      <CardTitle className="custom-card-title">
        {title}
      </CardTitle>
      {isLoading ? (
        <ChartSkeleton type={chartType} />
      ) : (
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      )}
    </CardBody>
  </Card>
);

export default ChartCard;
