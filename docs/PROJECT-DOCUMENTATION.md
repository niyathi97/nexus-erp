\# NEXUS ERP - System Architecture



\## 1. Overview



NEXUS ERP is a full-stack ERP/CRM application designed for wholesale and distribution business operations.



The system provides modules for:



\- Authentication and role-based access

\- Customer CRM

\- Product management

\- Inventory and stock movements

\- Sales challans

\- Dashboard and navigation



The application follows a layered architecture with a React frontend, Express backend, Prisma ORM, and PostgreSQL database.



\---



\## 2. High-Level Architecture



```text

&#x20;                   User / Browser

&#x20;                         |

&#x20;                         v

&#x20;             +-----------------------+

&#x20;             |    React Frontend     |

&#x20;             | TypeScript + Vite     |

&#x20;             +-----------+-----------+

&#x20;                         |

&#x20;                    REST API

&#x20;                         |

&#x20;                         v

&#x20;             +-----------------------+

&#x20;             |    Express Backend    |

&#x20;             |      Node.js/TS       |

&#x20;             +-----------+-----------+

&#x20;                         |

&#x20;            +------------+------------+

&#x20;            |                         |

&#x20;            v                         v

&#x20;     +-------------+          +---------------+

&#x20;     | JWT / RBAC  |          | Prisma ORM    |

&#x20;     +-------------+          +-------+-------+

&#x20;                                     |

&#x20;                                     v

&#x20;                             +---------------+

&#x20;                             |  PostgreSQL   |

&#x20;                             +---------------+

