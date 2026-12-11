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
     0.47
    ],
    [
     0.48,
     0.47
    ],
    [
     0.77,
     -0.08,
     "out"
    ]
   ],
   "z": [
    [
     0,
     -1.3
    ],
    [
     0.48,
     -1.3
    ],
    [
     0.77,
     0,
     "out"
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/product.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.05,
    "x": 0.0,
    "y": 0,
    "portrait": {
     "x": -2.3703,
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
     0.47
    ],
    [
     0.29,
     0.47
    ],
    [
     0.68,
     -0.08,
     "out"
    ]
   ],
   "z": [
    [
     0,
     -1.3
    ],
    [
     0.29,
     -1.3
    ],
    [
     0.68,
     0,
     "out"
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/brand.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.05,
    "x": 0,
    "y": -0.1769,
    "portrait": {
     "x": 0.5396,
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
     0.47
    ],
    [
     0.29,
     0.47
    ],
    [
     0.68,
     -0.08,
     "out"
    ]
   ],
   "z": [
    [
     0,
     -1.3
    ],
    [
     0.29,
     -1.3
    ],
    [
     0.68,
     0,
     "out"
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/media.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.05,
    "x": 0,
    "y": 0.0,
    "portrait": {
     "x": -0.263,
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
     0.47
    ],
    [
     0.29,
     0.47
    ],
    [
     0.68,
     -0.08,
     "out"
    ]
   ],
   "z": [
    [
     0,
     -1.3
    ],
    [
     0.29,
     -1.3
    ],
    [
     0.68,
     0,
     "out"
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/promo.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.05,
    "x": 0,
    "y": -0.366,
    "portrait": {
     "x": -0.4367,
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
     0.47
    ],
    [
     0.29,
     0.47
    ],
    [
     0.68,
     -0.08,
     "out"
    ]
   ],
   "z": [
    [
     0,
     -1.3
    ],
    [
     0.29,
     -1.3
    ],
    [
     0.68,
     0,
     "out"
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/diagnosis.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.05,
    "x": 0,
    "y": 0.1688,
    "portrait": {
     "x": -0.7272,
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
     0.47
    ],
    [
     0.29,
     0.47
    ],
    [
     0.68,
     -0.08,
     "out"
    ]
   ],
   "z": [
    [
     0,
     -1.3
    ],
    [
     0.29,
     -1.3
    ],
    [
     0.68,
     0,
     "out"
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/cases.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.05,
    "x": 0,
    "y": -1.1817,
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
     0.47
    ],
    [
     0.29,
     0.47
    ],
    [
     0.68,
     -0.08,
     "out"
    ]
   ],
   "z": [
    [
     0,
     -1.3
    ],
    [
     0.29,
     -1.3
    ],
    [
     0.68,
     0,
     "out"
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/geo.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.05,
    "x": 0,
    "y": 0.0958,
    "portrait": {
     "x": -0.3559,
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
     0.47
    ],
    [
     0.29,
     0.47
    ],
    [
     0.68,
     -0.08,
     "out"
    ]
   ],
   "z": [
    [
     0,
     -1.3
    ],
    [
     0.29,
     -1.3
    ],
    [
     0.68,
     0,
     "out"
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/russia.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.05,
    "x": 0,
    "y": -0.2133,
    "portrait": {
     "x": 0.8428,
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
     0.47
    ],
    [
     0.29,
     0.47
    ],
    [
     0.68,
     -0.08,
     "out"
    ]
   ],
   "z": [
    [
     0,
     -1.3
    ],
    [
     0.29,
     -1.3
    ],
    [
     0.68,
     0,
     "out"
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/usha.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.05,
    "x": 0,
    "y": 0.0,
    "portrait": {
     "x": 0.4018,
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
     0.47
    ],
    [
     0.29,
     0.47
    ],
    [
     0.68,
     -0.08,
     "out"
    ]
   ],
   "z": [
    [
     0,
     -1.3
    ],
    [
     0.29,
     -1.3
    ],
    [
     0.68,
     0,
     "out"
    ]
   ]
  },
  "layers": [
   {
    "id": "pic",
    "src": "art/ref/start.webp",
    "depth": 10,
    "fit": "cover",
    "over": 1.05,
    "x": 0,
    "y": 0.0,
    "portrait": {
     "x": -0.6792,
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
