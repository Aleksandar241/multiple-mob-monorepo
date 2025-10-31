import 'expo-router/entry';

import { setBackgroundMessageHandler } from '@repo/notifications';
import { setSecurityFallbackComponent } from '@repo/security';

import { Security } from './features/core/screens/Security';
import './theme';

setSecurityFallbackComponent(Security);
setBackgroundMessageHandler();
