const ROLES = {
    SUPER_ADMIN: 'sa',       // Tizim egasi
    ADMIN: 'admin',          // Filial menejeri
    DISPATCHER: 'dispatch',  // Dispetcher
    COURIER: 'courier',      // Kuryer
    CLIENT: 'client',        // Buyurtmachi (mijoz)
    SUPPORT: 'support'       // Qo'llab-quvvatlash
};

const PERMISSIONS = {
    CAN_MANAGE_USERS: [ROLES.SUPER_ADMIN, ROLES.ADMIN],
    CAN_VIEW_ALL_ORDERS: [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.DISPATCHER],
    CAN_CREATE_ORDER: [ROLES.CLIENT, ROLES.ADMIN, ROLES.DISPATCHER],
    CAN_UPDATE_STATUS: [ROLES.COURIER, ROLES.DISPATCHER, ROLES.ADMIN]
};

window.ROLES = ROLES;
window.PERMISSIONS = PERMISSIONS;
