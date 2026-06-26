import ModulePage from '../components/ModulePage';
import { moduleConfigs } from '../services/moduleConfigs.jsx';

const ModuleRendererPage = ({ moduleKey }) => {
  const config = moduleConfigs[moduleKey];
  return <ModulePage moduleKey={moduleKey} {...config} />;
};

export default ModuleRendererPage;
