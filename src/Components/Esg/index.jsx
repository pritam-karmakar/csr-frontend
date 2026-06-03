import React, { useEffect, useState } from "react";
import {
  Card,
  Col,
  Container,
  Row,
  CardHeader,
  CardBody,
  CardTitle,
  CardText,
  CardImg,
} from "reactstrap";
import { Breadcrumbs, Image } from "../../AbstractElements";
import { Droplet, Zap, Cpu, Thermometer, Anchor, Home, Globe, Heart, Book, Users, Briefcase, Tool, Shield, Link } from 'react-feather';

const Index = () => {
  const [activeSection, setActiveSection] = useState('environment');

  const handleClick = (section) => {
    setActiveSection(section === activeSection ? null : section);
  };
  
  const esgData = {
    environment: [
      { name: 'Clean Water & Sanitation', icon: require('../../assets/images/environment/clean-water.png'), count: 4 },
      { name: 'Affordable & Clean Energy', icon: require('../../assets/images/environment/affordable-clean.png'), count: 5 },
      { name: 'Industry Innovation & Infrastructure', icon: require('../../assets/images/environment/industry-Innovation.png'), count: 2 },
      { name: 'Sustainable Cities & Communities', icon: require('../../assets/images/environment/sustainable-cities.png'), count: 1 },
      { name: 'Responsible Consumption & Production', icon: require('../../assets/images/environment/responsible-consumption.png'), count: 4 },
      { name: 'Climate Action', icon: require('../../assets/images/environment/climate.png'), count: 6 },
      { name: 'Life Below Water', icon: require('../../assets/images/environment/life-below.png'), count: 2 },
      { name: 'Life on Land', icon: require('../../assets/images/environment/life-on.png'), count: 3 },
    ],
    social: [
      { name: 'No Poverty', icon: require('../../assets/images/social/no-poverty.png'), count: 0 },
      { name: 'Zero Hunger', icon: require('../../assets/images/social/zero-hunger.png'), count: 0 },
      { name: 'Good Health and Well-being', icon: require('../../assets/images/social/good-health.png'), count: 0 },
      { name: 'Quality Education', icon: require('../../assets/images/social/quality-education.png'), count: 0 },
      { name: 'Gender Equality', icon: require('../../assets/images/social/gender-equality.png'), count: 0 },
      { name: 'Clean Water & Sanitation', icon: require('../../assets/images/environment/clean-water.png'), count: 0 },
      { name: 'Decent Work and Economic Growth', icon: require('../../assets/images/social/decent-work-and-economic-growth.png'), count: 0 },
      { name: 'Industry Innovation & Infrastructure', icon: require('../../assets/images/environment/industry-Innovation.png'), count: 0 },
      { name: 'Reduced Inequalities', icon: require('../../assets/images/social/gender-equality.png'), count: 0 },
      { name: 'Responsible Consumption & Production', icon: require('../../assets/images/environment/responsible-consumption.png'), count: 0 },
      { name: 'Peace, Justice and Strong Institutions', icon: require('../../assets/images/social/peace-justice-and-strong-institutions.png'), count: 0 },
    ],
    governance: [
      { name: 'Gender Equality', icon: require('../../assets/images/social/gender-equality.png'), count: 0 },
      { name: 'Decent Work and Economic Growth', icon: require('../../assets/images/social/decent-work-and-economic-growth.png'), count: 0 },
      { name: 'Industry Innovation & Infrastructure', icon: require('../../assets/images/environment/industry-Innovation.png'), count: 0 },
      { name: 'Sustainable Cities & Communities', icon: require('../../assets/images/environment/sustainable-cities.png'), count: 0 },
      { name: 'Responsible Consumption & Production', icon: require('../../assets/images/environment/responsible-consumption.png'), count: 0 },
      { name: 'Climate Action', icon: require('../../assets/images/environment/climate.png'), count: 0 },
      { name: 'Peace, Justice and Strong Institutions', icon: require('../../assets/images/social/peace-justice-and-strong-institutions.png'), count: 0 },
      { name: 'Partnerships for the Goals', icon: require('../../assets/images/gov/partnership.png'), count: 0 },
    ],
  };
  return (
    <Container fluid={true}>
      <Breadcrumbs mainTitle="ESG" parent="Apps" title="ESG" />
      <Row className="general-widget">
        <Col>
          <Card className={`o-hidden card`}>
            <CardBody>
              <CardTitle tag="h3">
                What is environmental, social and governance (ESG)?
              </CardTitle>
              <CardText
                tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                Environmental, social and governance (ESG) is a framework used
                to assess an organization's business practices and performance
                on various sustainability and ethical issues. It also provides a
                way to measure business risks and opportunities in those areas.
                In capital markets, some investors use ESG criteria to evaluate
                companies and help determine their investment plans, a practice
                known as ESG investing.
              </CardText>
              <CardText
                tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                While sustainability, ethics and corporate governance are
                generally considered to be non-financial performance indicators,
                the role of an ESG program is to ensure accountability and the
                implementation of systems and processes to manage a company's
                impact, such as its carbon footprint and how it treats
                employees, suppliers and other stakeholders. ESG initiatives
                also contribute to broader business sustainability efforts that
                aim to position companies for long-term success based on
                responsible corporate management and business strategies.
              </CardText>
              <div className="border border-1 p-3 my-3 rounded shadow">
                <h3 className="text-center mb-4">3 Pillars of ESG</h3>
                <Row className="justify-content-center text-center mb-4 border-bottom m-0">
                  {Object.keys(esgData).map((section) => (
                    <Col xs="12" md="4" key={section} className='d-flex justify-content-center'>
                      <div
                        className={`esg-button ${section}-gradient shadow border border-4 ${activeSection === section ? 'border-primary' : 'border-light-subtle'}`}
                        onClick={() => handleClick(section)}
                      >
                        <span>{section.charAt(0).toUpperCase() + section.slice(1)}</span>
                        <span className="badge esg-badge">{esgData[section].reduce((sum, item) => sum + item.count, 0)}</span>
                      </div>
                    </Col>
                  ))}
                </Row>
                <Row className="text-center">
                  {/* Cards Section */}
                  {esgData[activeSection]?.map((item) => (
                    <Col xs="12" md="4" lg="3" key={item.name} className="d-flex justify-content-center">
                      <Card className="shadow-none border-0 rounded-3 mb-0">
                        <div>
                          <Image attrImage={{ className: 'img-fluid', src: item.icon, alt: '', width: 150 }} />
                        </div>
                        <h5>{item.name}</h5>
                        <p className={`text-muted ${activeSection === 'environment' ? 'text-primary' : 'border-light-subtle'}`}>{item.count} Projects</p>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </div>
              {/* <CardTitle tag="h3">What are the criteria for ESG?</CardTitle>
              <CardText
                tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                As the number of ESG funds for managing investments rises,
                business and IT leaders in companies increasingly are paying
                attention to ESG as a functional approach to doing business.
                Each aspect of ESG plays an important role in the effort to
                increase a company's focus on sustainable and ethical practices.
                Here are details on common ESG criteria used by companies and
                investors.
              </CardText>
              <CardText
                tag="b"
                style={{
                  fontSize: 15,
                }}
              >
                Environmental
              </CardText>
              <CardText
                tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                Environmental factors involve considerations of an
                organization's overall impact on the environment and the
                potential risks and opportunities it faces because of
                environmental issues, such as climate change and measures to
                protect natural resources. Examples of environmental factors
                that can be ESG criteria include the following:
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Energy consumption and efficiency.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Carbon footprint, including greenhouse gas emissions.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Waste management.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Air and water pollution.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Deforestation.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Natural resource depletion.
              </CardText>
              <CardTitle tag="h3">Social</CardTitle>
              <CardText
                tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                Social factors address how a company treats different groups of
                people -- employees, suppliers, customers, community members and
                more. The criteria used include these examples:
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Fair pay for employees, including a living wage.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Diversity, equity and inclusion (DEI) programs.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Employee experience and engagement.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Workplace health and safety.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Data protection and privacy policies.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Fair treatment of customers and suppliers.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Customer satisfaction levels.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Community relations, including the organization's
                connection to and impact on the local communities in which it
                operates.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Funding of projects or institutions that help poor and
                underserved communities.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Support for human rights and labor standards.
              </CardText>
              <CardTitle tag="h3">Governance</CardTitle>
              <CardText
                tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                Governance factors examine how a company polices itself,
                focusing on internal controls and practices to maintain
                compliance with regulations, industry best practices and
                corporate policies. Examples include the following:
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Company leadership and management.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Board composition, including its diversity and
                structure.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Executive compensation policies.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Financial transparency and business integrity.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Regulatory compliance and risk management initiatives.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Ethical business practices.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Rules on corruption, bribery, conflicts of interest,
                and political donations and lobbying.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Whistleblower programs.
              </CardText>
              <CardTitle tag="h3">Why does ESG investing matter, and how does it work?</CardTitle>
              <CardText
                tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                In many cases, customer behavior has changed to focus on more sustainable practices. People increasingly look to recycle, minimize waste and make greener choices on products and to reward businesses that act responsibly. In ESG investing, those goals also influence decisions on investment choices.
              </CardText>
              <CardText
                tag="p"
                style={{
                  fontSize: 15,
                }}
              >
               Often, both individual and institutional investors who consider ESG issues want to use their money to support companies that align with their own values on environmental sustainability and social responsibility. In addition, such companies could have better long-term financial performance than other organizations because of lower costs, reduced business risks and new marketing opportunities, potentially leading them to outperform in the stock market. ESG investing has seen strong growth as a result.
              </CardText>
              <CardText
                tag="p"
                style={{
                  fontSize: 15,
                }}
              >
               The process involves several steps to provide relevant ESG data to investors. Companies track internal ESG metrics, which can differ from organization to organization based on the industry, business makeup and corporate priorities. They can then use various ESG reporting frameworks to document and publish the results. Next, different ESG rating agencies analyze the reports and award ESG scores to the companies. ESG investors can factor all of that information into their investment decisions.
              </CardText>
              <CardText
                tag="p"
                style={{
                  fontSize: 15,
                }}
              >
               ESG funds are nontraditional in that they focus on the following:
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022; Monitoring performance to evaluate business sustainability.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022;  Taking a longer-term view that can help improve the financial stability of companies.
              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022;  Investing in companies or industries that meet specific ESG-based criteria.
              </CardText>

              <CardTitle tag="h3">Pros and cons of ESG</CardTitle>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                The pros of ESG practices for investors and companies include the following:
              </CardText>
              <CardText tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022;  <b>Taking a longer-term view that can help improve the financial stability of companies.</b> Sustainability funds can achieve similar or better returns compared to traditional funds, according to 2022 performance data from Morningstar, an investment research, management and technology company.
              </CardText>
              <CardText tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022;  <b>ESG can attract new customers for additional growth.</b> Consumers and business customers who factor ESG considerations into their buying decisions are likely to seek out products or services provided by companies that are focused on ESG.
              </CardText>
              <CardText tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022;  <b>ESG investing pushes companies to make other positive investment decisions.</b> Organizations with ESG initiatives tend to focus on a wide range of environmental issues and ethical practices. For example, ESG aligns with the triple bottom line, a sustainability-focused accounting framework that companies can use to measure the overall economic value they create and their social and environmental impact.
              </CardText>
              <CardText tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022;  <b>ESG helps companies attract and retain high-quality employees.</b> It can boost employee motivation and increase overall productivity by giving workers a sense of purpose.
              </CardText>
              <CardText tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022;  <b>ESG can cut costs.</b> When ESG practices are incorporated into the fabric of an organization, operating expenses, energy bills and other costs can be reduced over time.

              </CardText>
              <CardText
                style={{
                  fontSize: 15,
                }}
              >
                Potential cons of ESG practices include the following:
              </CardText>
              <CardText tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022;  <b>ESG doesn't follow a one-size-fits-all approach.</b> The approach to ESG that works for one company might not work for another, which complicates both management of ESG initiatives and ESG investing. The need to weave ESG efforts into both day-to-day business practices and long-term strategies adds more complications.

              </CardText>
              <CardText tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022;  <b>ESG strategies that aren't authentic can backfire.</b> Organizations that focus on ESG inconsistently, use it as a brand image ploy or disconnect it from their business strategy likely won't be successful. For example, a company that engages in greenwashing -- a term for making false or misleading claims about environmental actions -- could face a customer backlash that affects revenue and the value of its stock.

              </CardText>
              <CardText tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022;  <b>Strong stock market performance isn't guaranteed.</b> While there are success stories, focusing on ESG doesn't guarantee strong performance by a company's stock. In addition to other internal factors, changes in market conditions, business trends and the overall economy can negatively affect the performance of companies and ESG funds alike.

              </CardText>
              <CardText tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022;  <b>Creating a diverse investment portfolio can be difficult.</b> For investors focused on an ESG-led investment strategy, it might be harder to create a balanced portfolio that aligns with long-term goals.

              </CardText>
              <CardText tag="p"
                style={{
                  fontSize: 15,
                }}
              >
                &#x2022;  <b>Detailed performance reporting across different ESG criteria can be challenging.</b>Most ESG factors aren't tied directly to financial data, resulting in additional effort to provide tangible performance results. Further, knowledge gaps reside between ESG information and supply chain as reporting standards and frameworks are not consistently applied.

              </CardText> */}
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};
export default Index;
