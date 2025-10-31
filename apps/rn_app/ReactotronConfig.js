import Reactotron from 'reactotron-react-native';

const reactotron = Reactotron.configure({ name: 'RN_APP' })
  .useReactNative()
  .connect();

export default reactotron;
