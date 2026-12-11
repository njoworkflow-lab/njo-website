// The page that follows the reference: the three built scenes, then one full picture for each further chapter.
// Written by control-room/tools/build_ref.py.
import { SCENES as BASE } from './ref-base-scenes.js';
const HERO = [
 {
  "id": "product",
  "stills": [
   [
    0,
    "ref-product"
   ]
  ],
  "textAlpha": 0.92,
  "camera": {
   "fov": 40,
   "x": [
    [
     0,
     0
    ]
   ],
   "y": [
    [
     0,
     0
    ]
   ],
   "z": [
    [
     0,
     0.25
    ],
    [
     1,
     -0.75
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/product.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.1,
    "x": 0.0,
    "y": 0,
    "portrait": {
     "x": -2.4832,
     "y": 0
    }
   }
  ]
 },
 {
  "id": "brand",
  "stills": [
   [
    0,
    "ref-brand"
   ]
  ],
  "textAlpha": 0.92,
  "camera": {
   "fov": 40,
   "x": [
    [
     0,
     0
    ]
   ],
   "y": [
    [
     0,
     0
    ]
   ],
   "z": [
    [
     0,
     0.25
    ],
    [
     1,
     -0.75
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/brand.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.1,
    "x": 0,
    "y": -0.1853,
    "portrait": {
     "x": 0.5653,
     "y": 0
    }
   }
  ]
 },
 {
  "id": "media",
  "stills": [
   [
    0,
    "ref-media"
   ]
  ],
  "textAlpha": 0.92,
  "camera": {
   "fov": 40,
   "x": [
    [
     0,
     0
    ]
   ],
   "y": [
    [
     0,
     0
    ]
   ],
   "z": [
    [
     0,
     0.25
    ],
    [
     1,
     -0.75
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/media.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.1,
    "x": 0,
    "y": 0.0,
    "portrait": {
     "x": -0.2755,
     "y": 0
    }
   }
  ]
 },
 {
  "id": "promo",
  "stills": [
   [
    0,
    "ref-promo"
   ]
  ],
  "textAlpha": 0.92,
  "camera": {
   "fov": 40,
   "x": [
    [
     0,
     0
    ]
   ],
   "y": [
    [
     0,
     0
    ]
   ],
   "z": [
    [
     0,
     0.25
    ],
    [
     1,
     -0.75
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/promo.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.1,
    "x": 0,
    "y": -0.4007,
    "portrait": {
     "x": -0.4575,
     "y": 0
    }
   }
  ]
 },
 {
  "id": "diagnosis",
  "stills": [
   [
    0,
    "ref-diagnosis"
   ]
  ],
  "textAlpha": 0.92,
  "camera": {
   "fov": 40,
   "x": [
    [
     0,
     0
    ]
   ],
   "y": [
    [
     0,
     0
    ]
   ],
   "z": [
    [
     0,
     0.25
    ],
    [
     1,
     -0.75
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/diagnosis.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.1,
    "x": 0,
    "y": 0.1768,
    "portrait": {
     "x": -0.7618,
     "y": 0
    }
   }
  ]
 },
 {
  "id": "cases",
  "stills": [
   [
    0,
    "ref-cases"
   ]
  ],
  "textAlpha": 0.92,
  "camera": {
   "fov": 40,
   "x": [
    [
     0,
     0
    ]
   ],
   "y": [
    [
     0,
     0
    ]
   ],
   "z": [
    [
     0,
     0.25
    ],
    [
     1,
     -0.75
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/cases.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.1,
    "x": 0,
    "y": -1.238,
    "portrait": {
     "x": 0.0,
     "y": 0
    }
   }
  ]
 },
 {
  "id": "geo",
  "stills": [
   [
    0,
    "ref-geo"
   ]
  ],
  "textAlpha": 0.92,
  "camera": {
   "fov": 40,
   "x": [
    [
     0,
     0
    ]
   ],
   "y": [
    [
     0,
     0
    ]
   ],
   "z": [
    [
     0,
     0.25
    ],
    [
     1,
     -0.75
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/geo.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.1,
    "x": 0,
    "y": 0.1003,
    "portrait": {
     "x": -0.3728,
     "y": 0
    }
   }
  ]
 },
 {
  "id": "russia",
  "stills": [
   [
    0,
    "ref-russia"
   ]
  ],
  "textAlpha": 0.92,
  "camera": {
   "fov": 40,
   "x": [
    [
     0,
     0
    ]
   ],
   "y": [
    [
     0,
     0
    ]
   ],
   "z": [
    [
     0,
     0.25
    ],
    [
     1,
     -0.75
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/russia.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.1,
    "x": 0,
    "y": -0.2711,
    "portrait": {
     "x": 0.8829,
     "y": 0
    }
   }
  ]
 },
 {
  "id": "usha",
  "stills": [
   [
    0,
    "ref-usha"
   ]
  ],
  "textAlpha": 0.92,
  "camera": {
   "fov": 40,
   "x": [
    [
     0,
     0
    ]
   ],
   "y": [
    [
     0,
     0
    ]
   ],
   "z": [
    [
     0,
     0.25
    ],
    [
     1,
     -0.75
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/usha.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.1,
    "x": 0,
    "y": 0.0,
    "portrait": {
     "x": 0.4209,
     "y": 0
    }
   }
  ]
 },
 {
  "id": "start",
  "stills": [
   [
    0,
    "ref-start"
   ]
  ],
  "textAlpha": 0.92,
  "camera": {
   "fov": 40,
   "x": [
    [
     0,
     0
    ]
   ],
   "y": [
    [
     0,
     0
    ]
   ],
   "z": [
    [
     0,
     0.25
    ],
    [
     1,
     -0.75
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/start.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.1,
    "x": 0,
    "y": 0.0,
    "portrait": {
     "x": -0.7116,
     "y": 0
    }
   }
  ]
 },
 {
  "id": "onward",
  "stills": [
   [
    0,
    "opening-2"
   ]
  ],
  "textAlpha": 0.92,
  "camera": {
   "fov": 40,
   "x": [
    [
     0,
     0
    ]
   ],
   "y": [
    [
     0,
     0
    ]
   ],
   "z": [
    [
     0,
     0.2
    ],
    [
     1,
     -0.4
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/still-opening-2.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.08,
    "portrait": {
     "x": 0,
     "y": 0
    }
   }
  ]
 }
];
export const SCENES = [...BASE, ...HERO];
