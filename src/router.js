// // App.js
// import React from 'react';
// import { View } from 'react-native';
// import HomeScreens from './screens/HomeScreens/HomeScreens';
// import AboutScreen from './screens/AboutScreen/AboutScreen';

// const App = () => {
//     const [currentScreen, setCurrentScreen] = React.useState('Home');

//     const renderScreen = () => {
//         switch (currentScreen) {
//             case 'Home':
//                 return <HomeScreens navigation={{ navigate: setCurrentScreen }} />;
//             case 'About':
//                 return <AboutScreen />;
//             default:
//                 return null;
//         }
//     };

//     return (
//         <View style={{ flex: 1 }}>
//             {renderScreen()}
//         </View>
//     );
// };

// export default App;
