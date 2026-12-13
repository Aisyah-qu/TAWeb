
import {
    LayoutDashboardIcon,
    CalendarIcon,
    FilesIcon,
    FileCheckIcon
} from 'vue-tabler-icons';

export interface menu {
    header?: string;
    title?: string;
    icon?: any;
    to?: string;
    chip?: string;
    chipColor?: string;
    chipBgColor?: string;
    chipVariant?: string;
    chipIcon?: string;
    children?: menu[];
    disabled?: boolean;
    type?: string;
    subCaption?: string;
    external?: boolean;
}

// Daftar menu utama aplikasi Lunar
const sidebarItem: menu[] = [
    { header: 'MENU UTAMA' },

    {
        title: 'Beranda',
        icon: LayoutDashboardIcon,
        to: '/',
        external: false
    },
    {
        title: 'Kalender',
        icon: CalendarIcon,
        to: '/kalender',
        external: false
    },
    {
        title: 'Catatan',
        icon: FilesIcon,
        to: '/catatan',
        external: false
    },
    {
        title: 'Riwayat',
        icon: FileCheckIcon,
        to: '/riwayat',
        external: false
    }
];

export default sidebarItem;
