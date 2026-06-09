"use client";
import { Image } from "@heroui/image";
import { useState } from "react";
import { Snippet } from "@heroui/snippet";
import { Code } from "@heroui/code";
import { Button } from "@heroui/button";

import { title, subtitle } from "@/components/primitives";
import ConfettiButton from "@/components/confettiButton";

export default function Home() {
  const [spinning, setSpinning] = useState(false);

  const spinButton = () => {
    setSpinning(true);
    setTimeout(() => setSpinning(false), 1500);
  };

  return(
    <div>
        <h1 className= {title()}> Brands available in Sephora </h1>
        <p>Here are the available brands that sephora offers!</p>
        <p>Click on the LOGO's to be redirected to the retail site</p>
        <p>The () are also a part of Selena's everyday makeup routine!</p>
        <a href="https://www.rhodeskin.com/?utm_source=google&utm_medium=paid&utm_campaign=FF_Search_Brand_US&utm_content=188246233335&utm_term=rhode&utm_source=google&utm_medium=cpc&utm_campaign=23207825889&utm_adgroup=188246233335&utm_content=797809094399&utm_term=rhode&gad_source=1&gad_campaignid=23207825889&gbraid=0AAAAAok-sx9y50v9pPxG_nSJ59ygXmsob&gclid=Cj0KCQjw0JnRBhDJARIsALobnXb4GcgVN6B2ZSujJSeXIKqc6UZIpnoltNfaMVSRVBfIM3CWTunTvusaAmn7EALw_wcB">
        <Image
          alt="rhode"
          src= "data:image/png;base64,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"
          width= {600}
        />
       </a>

       <p> RHODE (skincare, lip products)</p>


        <a href="https://www.rarebeauty.com/">
        <Image
          alt= "rare beauty"
          src= "data:image/png;base64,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"
          width= {400}
          />
          </a>

        <p> RARE BEAUTY (blush, eye liner)</p>

        <a href="https://www.charlottetilbury.com/us">
        <Image
          alt = "charlotte tilbury"
          src= "data:image/png;base64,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"
          width= {450}
          />
        </a>
        <p>CHARLOTTE TILBURY (setting spray)</p>

        <a href="https://summerfridays.com/">
        <Image
          alt= "Summer fridays"
          src= "https://cdn.shopify.com/s/files/1/2382/2877/files/logo_c9dbae13-648a-48fc-a1f0-126bf2c9a9f1.png?height=628&pad_color=edebe8&v=1613616236&width=1200"
          width= {500}
          />
        </a>
        <p>SUMMER FRIDAYS (lip products)</p>

        <a href="https://patrickta.com/">
        <Image
        alt= "Patrick Ta"
        src= "https://tumaquillajemexico.com/cdn/shop/collections/WC_Mano_Negra_Bold_2.png?v=1726523805"
        width= {400}
        />
        </a>

        <p>PATRICK TA (bronzer+blush)</p>

        <a href="http://hudabeauty.com/en-us">
        <Image
        alt= "Huda Beauty"
        src= "data:image/jpeg;base64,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"
        width= {300}
        />
        </a>

        <p>HUDA BEAUTY (powder, lip liner)</p>

        <a href="https://www.hourglasscosmetics.com/">
        <Image
        alt= "Hourglass"
        src= "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPRv09z7RC_S0WDCPI1T2CAWco4KXnpvHtag&s"
        width= {550}
        />
        </a>

        <p>HOURGLASS (skin tint)</p>


    </div>
  ) ;

}

