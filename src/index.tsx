import './styles.css';
import { definePterodactylExtension } from '@pterodactyl/sdk';
import { named } from './named';

export default definePterodactylExtension({
    setup({ screens }) {
        screens.register('nodes', named(() => import('./Nodes')));
    },
});
