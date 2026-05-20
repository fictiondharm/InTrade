export interface HSChapter { code: string; name: string; description: string; subheadings: HSSubheading[]; }
export interface HSSubheading { code: string; name: string; description: string; tariffLines: HSTariffLine[]; }
export interface HSTariffLine { code: string; name: string; description: string; indiaBasicDuty: string; indiaPrefDuty: string; sgstRate: string; cgstRate: string; unit: string; restricted: boolean; notes: string; }
export const hsCodeTree: HSChapter[] = [
{
  "code": "27",
  "name": "Mineral Fuels, Mineral Oils and Products",
  "description": "Coal, petroleum, natural gas, bituminous substances, mineral waxes",
  "subheadings": [
    {
      "code": "2701",
      "name": "Coal; Briquettes, Ovoids and Similar Solid Fuels",
      "description": "Anthracite, bituminous, sub-bituminous coal",
      "tariffLines": [
        {
          "code": "270111",
          "name": "Anthracite Coal",
          "description": "Anthracite coal, not agglomerated",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Major imports from South Africa, Indonesia"
        },
        {
          "code": "270112",
          "name": "Bituminous Coal",
          "description": "Bituminous coal, not agglomerated",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Used in steel, power, cement industries"
        },
        {
          "code": "270119",
          "name": "Other Coal",
          "description": "Other coal, not agglomerated",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Import dependency ~85%"
        },
        {
          "code": "270120",
          "name": "Briquettes of Coal",
          "description": "Briquettes, ovoids, similar solid fuels from coal",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Petroleum coke imports growing"
        }
      ]
    },
    {
      "code": "2702",
      "name": "Lignite",
      "description": "Agglomerated lignite and peat",
      "tariffLines": [
        {
          "code": "270210",
          "name": "Lignite (Excluding Agglomerated)",
          "description": "Lignite, not agglomerated",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Domestic production from Neyveli"
        },
        {
          "code": "270220",
          "name": "Agglomerated Lignite",
          "description": "Agglomerated lignite",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Limited commercial use"
        }
      ]
    },
    {
      "code": "2704",
      "name": "Coke and Semi-Coke",
      "description": "Coke and semi-coke of coal, lignite or peat",
      "tariffLines": [
        {
          "code": "270411",
          "name": "Coke and Semi-Coke of Coal",
          "description": "Coke and semi-coke of coal",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Blast furnace grade imports from USA"
        },
        {
          "code": "270419",
          "name": "Other Coke",
          "description": "Other coke and semi-coke",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Foundry grade imports from China"
        },
        {
          "code": "270421",
          "name": "Coke of Lignite",
          "description": "Coke and semi-coke of lignite",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Used in foundry and steel re-heating"
        },
        {
          "code": "270429",
          "name": "Other Lignite Coke",
          "description": "Other coke of lignite",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Neyveli plant production"
        }
      ]
    },
    {
      "code": "2707",
      "name": "Oils and Tar from Coal",
      "description": "Oils and other products of high temperature coal distillation",
      "tariffLines": [
        {
          "code": "270710",
          "name": "Benzol",
          "description": "Benzol (benzene)",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Steel plant byproduct, limited domestic supply"
        },
        {
          "code": "270720",
          "name": "Toluol",
          "description": "Toluol (toluene)",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Solvent and chemical feedstock"
        },
        {
          "code": "270730",
          "name": "Xylol",
          "description": "Xylol (xylene)",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "PET bottle and fiber raw material"
        },
        {
          "code": "270740",
          "name": "Naphthalene",
          "description": "Naphthalene",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Pesticide and dye intermediate"
        },
        {
          "code": "270760",
          "name": "Phenol",
          "description": "Phenol",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Bakelite resin, caprolactam production"
        },
        {
          "code": "270791",
          "name": "Creosote Oils",
          "description": "Creosote oils",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Wood preservative, railway sleepers"
        },
        {
          "code": "270799",
          "name": "Other Coal Tar Oils",
          "description": "Other oils and products of coal tar",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Pitch, anthracene oil imports"
        }
      ]
    },
    {
      "code": "2709",
      "name": "Crude Petroleum Oils",
      "description": "Petroleum oils and oils from bituminous minerals, crude",
      "tariffLines": [
        {
          "code": "270900",
          "name": "Crude Petroleum Oil",
          "description": "Petroleum oils and oils from bituminous minerals, crude",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "0%",
          "cgstRate": "0%",
          "unit": "kg",
          "restricted": false,
          "notes": "India imports 85% of crude; Kuwait, Saudi, UAE, Iraq major suppliers"
        }
      ]
    },
    {
      "code": "2710",
      "name": "Petroleum Products",
      "description": "Petroleum oils (not crude), preparations nec",
      "tariffLines": [
        {
          "code": "271011",
          "name": "Light Oils and Preparations",
          "description": "Light oils and preparations, >=90% distills at 210C",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "kg",
          "restricted": false,
          "notes": "MS, HSD imports from Singapore, UAE"
        },
        {
          "code": "271012",
          "name": "Naphtha",
          "description": "Petroleum naphtha",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Petrochemical feedstock; LNG substituting naphtha"
        },
        {
          "code": "271019",
          "name": "Other Petroleum Oils",
          "description": "Other petroleum oils and preparations",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Fuel oil, lubes, base oils imports"
        },
        {
          "code": "271091",
          "name": "Waste Oils",
          "description": "Waste petroleum oils",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": true,
          "notes": "Import restricted, used oil recycling priority"
        }
      ]
    },
    {
      "code": "2711",
      "name": "Petroleum Gases",
      "description": "Petroleum gases and other gaseous hydrocarbons",
      "tariffLines": [
        {
          "code": "271111",
          "name": "LNG",
          "description": "Liquefied natural gas",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Spot and term contracts; Qatar, Australia major suppliers"
        },
        {
          "code": "271112",
          "name": "Propane",
          "description": "Liquefied propane",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Petrochemical feedstock, domestic cooking fuel"
        },
        {
          "code": "271113",
          "name": "Butanes",
          "description": "Liquefied butanes",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Blend into cooking gas (LPG)"
        },
        {
          "code": "271119",
          "name": "Other Petroleum Gases",
          "description": "Other petroleum gases",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Butadiene, ethylene feedstock"
        },
        {
          "code": "271121",
          "name": "Natural Gas",
          "description": "Natural gas in gaseous state",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Pipeline imports from Myanmar, Bangladesh"
        }
      ]
    },
    {
      "code": "2712",
      "name": "Petroleum Jelly",
      "description": "Petroleum jelly, paraffin wax, mineral wax, ozokerite",
      "tariffLines": [
        {
          "code": "271210",
          "name": "Petroleum Jelly",
          "description": "Petroleum jelly",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Cosmetics, pharmaceutical excipient"
        },
        {
          "code": "271220",
          "name": "Paraffin Wax",
          "description": "Paraffin wax containing less than 0.75% oil",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Candle making, packaging; domestic production from refineries"
        },
        {
          "code": "271290",
          "name": "Other Mineral Waxes",
          "description": "Other mineral waxes",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Slack wax imports from Russia, Singapore"
        }
      ]
    },
    {
      "code": "2713",
      "name": "Petroleum Coke",
      "description": "Petroleum coke, bitumen and other petroleum residues",
      "tariffLines": [
        {
          "code": "271311",
          "name": "Petroleum Coke (Not Calcined)",
          "description": "Petroleum coke, not calcined",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Fuel grade petcoke; imports from USA, Saudi Arabia"
        },
        {
          "code": "271312",
          "name": "Petroleum Coke (Calcined)",
          "description": "Petroleum coke, calcined",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Anode grade for aluminum; imports from USA, China"
        },
        {
          "code": "271320",
          "name": "Petroleum Bitumen",
          "description": "Petroleum bitumen",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Road construction, roofing; domestic refinery output"
        },
        {
          "code": "271390",
          "name": "Other Petroleum Residues",
          "description": "Other residues of petroleum oils",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Fuel oil, cracking feedstock"
        }
      ]
    }
  ]
},
{
  "code": "29",
  "name": "Organic Chemicals",
  "description": "Hydrocarbons, halogenated, sulphonated, nitro derivatives, acids, organo-sulfur compounds, enzymes",
  "subheadings": [
    {
      "code": "2901",
      "name": "Acyclic Hydrocarbons",
      "description": "Saturated and unsaturated acyclic hydrocarbons",
      "tariffLines": [
        {
          "code": "290110",
          "name": "Saturated Acyclic Hydrocarbons",
          "description": "Saturated acyclic hydrocarbons",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Ethane, propane, butane feedstock"
        },
        {
          "code": "290121",
          "name": "Ethylene",
          "description": "Ethylene",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "PE, PVC, PET monomer; domestic cracker production"
        },
        {
          "code": "290122",
          "name": "Propene (Propylene)",
          "description": "Propene (propylene)",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "PP, acrylic fiber, propylene oxide feedstock"
        },
        {
          "code": "290123",
          "name": "Butene and Isomers",
          "description": "Butene, butylene, isobutylene",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Polymer and chemical intermediate"
        },
        {
          "code": "290129",
          "name": "Other Acyclic Hydrocarbons",
          "description": "Other unsaturated acyclic hydrocarbons",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Acetylene, dienes imports"
        }
      ]
    },
    {
      "code": "2902",
      "name": "Cyclic Hydrocarbons",
      "description": "Benzene, toluene, xylene, styrene, cyclohexane",
      "tariffLines": [
        {
          "code": "290211",
          "name": "Cyclohexane",
          "description": "Cyclohexane",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Nylon 6, nylon 66 intermediate; domestic from reformate"
        },
        {
          "code": "290230",
          "name": "Benzene",
          "description": "Benzene",
          "indiaBasicDuty": "2%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Styrene, cumene, cyclohexane feedstock; import dependent"
        },
        {
          "code": "290241",
          "name": "Ortho-Xylene",
          "description": "Ortho-xylene",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Phthalic anhydride production"
        },
        {
          "code": "290242",
          "name": "Meta-Xylene",
          "description": "Meta-xylene",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Isotactic acid production"
        },
        {
          "code": "290243",
          "name": "Para-Xylene",
          "description": "Para-xylene",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "PET resin and fiber feedstock; major import"
        },
        {
          "code": "290244",
          "name": "Mixed Xylene Isomers",
          "description": "Mixed xylene isomers",
          "indiaBasicDuty": "2.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Solvent, blendstock"
        },
        {
          "code": "290250",
          "name": "Styrene",
          "description": "Styrene",
          "indiaBasicDuty": "2%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "PS, ABS, SB latex feedstock; domestic production growing"
        },
        {
          "code": "290260",
          "name": "Ethylbenzene",
          "description": "Ethylbenzene",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Styrene precursor"
        },
        {
          "code": "290270",
          "name": "Cumene",
          "description": "Cumene (isopropylbenzene)",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Phenol and acetone feedstock"
        },
        {
          "code": "290290",
          "name": "Other Cyclic Hydrocarbons",
          "description": "Other cyclic hydrocarbons",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Tetralin, indene, coumarone imports"
        }
      ]
    },
    {
      "code": "2905",
      "name": "Acyclic Alcohols and Derivatives",
      "description": "Methanol, ethanol, propanol, glycols, glycerol",
      "tariffLines": [
        {
          "code": "290511",
          "name": "Methanol",
          "description": "Methanol (methyl alcohol)",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Formaldehyde, DMT, acetic acid; domestic from natural gas"
        },
        {
          "code": "290512",
          "name": "Propan-1-ol (Propanol)",
          "description": "Propan-1-ol (propyl alcohol)",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Solvent, chemical intermediate"
        },
        {
          "code": "290513",
          "name": "Butan-1-ol (n-Butyl Alcohol)",
          "description": "Butan-1-ol",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Paint, coating solvent; domestic production exists"
        },
        {
          "code": "290514",
          "name": "Other Butanols",
          "description": "Other butanols",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Isobutanol, sec-butanol imports"
        },
        {
          "code": "290531",
          "name": "Ethylene Glycol (MEG)",
          "description": "Ethylene glycol",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "PET bottle chips, polyester yarn; major imports from Saudi"
        },
        {
          "code": "290532",
          "name": "Propylene Glycol",
          "description": "Propylene glycol",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Food grade, cosmetics, antifreeze"
        }
      ]
    },
    {
      "code": "2907",
      "name": "Phenols and Derivatives",
      "description": "Phenol, cresols, xylenols and their derivatives",
      "tariffLines": [
        {
          "code": "290711",
          "name": "Phenol",
          "description": "Phenol and its salts",
          "indiaBasicDuty": "5.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Bakelite, bisphenol A, caprolactam; domestic cumene route"
        },
        {
          "code": "290712",
          "name": "Cresols",
          "description": "Cresols and their salts",
          "indiaBasicDuty": "5.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Disinfectant, preservative intermediate"
        },
        {
          "code": "290715",
          "name": "Naphthols",
          "description": "Naphthols and their salts",
          "indiaBasicDuty": "5.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Dye and pigment intermediate"
        },
        {
          "code": "290723",
          "name": "Bisphenol A",
          "description": "Bisphenol A (BPA)",
          "indiaBasicDuty": "5.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Epoxy resin, polycarbonate feedstock; imports from Taiwan, Korea"
        }
      ]
    },
    {
      "code": "2909",
      "name": "Ethers, Epoxides and Acetals",
      "description": "Ethers, epoxides, acetals and derivatives",
      "tariffLines": [
        {
          "code": "290919",
          "name": "Other Acyclic Ethers",
          "description": "Other acyclic ethers",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "MTBE, ETBE fuel oxygenates"
        },
        {
          "code": "290930",
          "name": "Aromatic Ethers",
          "description": "Aromatic ethers and their derivatives",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Anisole, phenetole, aromatic ethers"
        },
        {
          "code": "290941",
          "name": "2,2-Oxydiethanol (DEG)",
          "description": "2,2-oxydiethanol (diethylene glycol)",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Polyester resin, antifreeze; imported from Saudi, Singapore"
        },
        {
          "code": "290951",
          "name": "Dioxane",
          "description": "Ethylene oxide derivatives",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "1,4-dioxane solvent, laboratory use"
        }
      ]
    },
    {
      "code": "2910",
      "name": "Epoxides",
      "description": "Epoxides, epoxyalcohols, epoxyphenols, epoxyethers",
      "tariffLines": [
        {
          "code": "291010",
          "name": "Oxirane (Ethylene Oxide)",
          "description": "Oxirane (ethylene oxide)",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "EG, ethanolamine production; domestic plant in Hazira"
        },
        {
          "code": "291020",
          "name": "Methyloxirane (Propylene Oxide)",
          "description": "Methyloxirane (propylene oxide)",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Propylene glycol, polyurethane foam; imports from Saudi, Thailand"
        },
        {
          "code": "291030",
          "name": "Epichlorohydrin",
          "description": "Epichlorohydrin",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Epoxy resin intermediate; domestic production exists"
        }
      ]
    },
    {
      "code": "2914",
      "name": "Carboxylic Acids",
      "description": "Acetic acid, formic acid, butyric acid, fatty acids",
      "tariffLines": [
        {
          "code": "291521",
          "name": "Acetic Acid",
          "description": "Acetic acid",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Vinegar, ester production, textile printing; domestic from methanol carbonylation"
        },
        {
          "code": "291531",
          "name": "Ethyl Acetate",
          "description": "Ethyl acetate",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Solvent for inks, adhesives, coatings"
        },
        {
          "code": "291612",
          "name": "Acrylic Acid and Esters",
          "description": "Acrylic acid and its salts and esters",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Superabsorbent polymers, adhesives, coatings; major imports from Japan, Taiwan"
        },
        {
          "code": "291614",
          "name": "Methyl Methacrylate (MMA)",
          "description": "Methyl methacrylate",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "PMMA sheet, acrylic bone cement; import dependent"
        },
        {
          "code": "291736",
          "name": "Terephthalic Acid (TPA)",
          "description": "Terephthalic acid and its salts",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "PET resin and fiber; PTA imports from Korea, Japan"
        },
        {
          "code": "291739",
          "name": "Other Aromatic Polycarboxylic Acids",
          "description": "Other aromatic polycarboxylic acids",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Trimellitic anhydride, pyromellitic dianhydride"
        }
      ]
    },
    {
      "code": "2921",
      "name": "Amines and Derivatives",
      "description": "Monoamines, polyamines, oxygen-containing amines",
      "tariffLines": [
        {
          "code": "292111",
          "name": "Methylamine, Dimethylamine, Trimethylamine",
          "description": "Methylamine, dimethylamine, trimethylamine and their salts",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Pesticide, surfactant, pharma intermediate"
        },
        {
          "code": "292119",
          "name": "Other Acyclic Monoamines",
          "description": "Other acyclic monoamines",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Ethanolamine imports from Saudi, USA"
        },
        {
          "code": "292122",
          "name": "Hexamethylenediamine",
          "description": "Hexamethylenediamine and its salts",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Nylon 66 feedstock; import dependent"
        },
        {
          "code": "292151",
          "name": "o-, m-, p-Phenylenediamine",
          "description": "o-Phenylenediamine, m-phenylenediamine, p-phenylenediamine",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Dye intermediate, rubber antioxidant"
        }
      ]
    },
    {
      "code": "2930",
      "name": "Organo-Sulfur Compounds",
      "description": "Thioalcohols, thiophenols, mercaptans, derivatives",
      "tariffLines": [
        {
          "code": "293020",
          "name": "Thiocarbamates",
          "description": "Thiocarbamates and dithiocarbamates",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Pesticide intermediates"
        },
        {
          "code": "293090",
          "name": "Other Organo-Sulfur Compounds",
          "description": "Other organo-sulfur compounds",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Mercaptans, thioethers, thiophenols; dye and pharma intermediates"
        }
      ]
    }
  ]
},
{
  "code": "30",
  "name": "Pharmaceutical Products",
  "description": "Medicaments, blood fractions, vaccines, cultures, diagnostic reagents",
  "subheadings": [
    {
      "code": "3002",
      "name": "Blood Products",
      "description": "Human blood, antisera, toxins, cultures, similar products",
      "tariffLines": [
        {
          "code": "300210",
          "name": "Antisera and Blood Fractions",
          "description": "Antisera and other blood fractions",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "IVIG, albumin, clotting factors; imports from USA, Europe"
        },
        {
          "code": "300220",
          "name": "Vaccines for Human Medicine",
          "description": "Vaccines for human medicine",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Polio, measles, COVID-19 vaccines; domestic production through Serum Institute, Bharat Biotech"
        },
        {
          "code": "300230",
          "name": "Vaccines for Veterinary Medicine",
          "description": "Vaccines for veterinary medicine",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Livestock and pet vaccines"
        },
        {
          "code": "300290",
          "name": "Toxins, Cultures of Micro-Organisms",
          "description": "Toxins, cultures of micro-organisms and similar products",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Diagnostic reagents, botulinum toxin"
        }
      ]
    },
    {
      "code": "3004",
      "name": "Medicaments (Dosage Form)",
      "description": "Medicaments put up for retail sale, tablets, capsules, ointments",
      "tariffLines": [
        {
          "code": "300410",
          "name": "Penicillins in Dosage Form",
          "description": "Penicillins in dosage form or retail packings",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Augmentin, Amoxil retail packs; India is global pharmacy of the world"
        },
        {
          "code": "300420",
          "name": "Other Antibiotics in Dosage Form",
          "description": "Other antibiotics in dosage form",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Cifran, Azithral retail packs"
        },
        {
          "code": "300431",
          "name": "Insulin in Dosage Form",
          "description": "Medicaments containing insulin",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Insulin pens, cartridges; imports from Novo Nordisk, Sanofi"
        },
        {
          "code": "300450",
          "name": "Vitamins in Dosage Form",
          "description": "Vitamins and their derivatives in dosage form",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Revital, Becosules, Shelcal; domestic market worth Rs 15,000 Cr"
        },
        {
          "code": "300490",
          "name": "Other Medicaments in Dosage Form",
          "description": "Other medicaments put up for retail sale",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Ayurvedic, homeopathic, allopathic retail packs; exports to 200+ countries"
        }
      ]
    }
  ]
},
{
  "code": "39",
  "name": "Plastics and Articles Thereof",
  "description": "Primary forms, plates, films, bags, tubes, pipes, fittings of plastics",
  "subheadings": [
    {
      "code": "3901",
      "name": "Polyethylene (PE)",
      "description": "Polymers of ethylene, in primary forms",
      "tariffLines": [
        {
          "code": "390110",
          "name": "LDPE (Linear Low Density Polyethylene)",
          "description": "Polyethylene having a specific gravity less than 0.94",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Film grade, injection moulding; domestic from Reliance, Haldia; imports from Saudi, UAE"
        },
        {
          "code": "390120",
          "name": "HDPE (High Density Polyethylene)",
          "description": "Polyethylene having a specific gravity 0.94 or more",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Blow moulding, pipe grade; domestic production surplus; exports growing"
        },
        {
          "code": "390190",
          "name": "Other Polymers of Ethylene",
          "description": "Other polymers of ethylene in primary forms",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "LLDPE, metallocene PE, ionomer; growing import from USA, Middle East"
        }
      ]
    },
    {
      "code": "3902",
      "name": "Polypropylene (PP)",
      "description": "Polymers of propylene or other olefins",
      "tariffLines": [
        {
          "code": "390210",
          "name": "Polypropylene (PP)",
          "description": "Polypropylene in primary forms",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Injection moulding, film, fiber; Reliance, Haldia domestic production; imports from Saudi, Singapore"
        },
        {
          "code": "390230",
          "name": "Propylene Copolymers",
          "description": "Propylene copolymers",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "RCP, TPO for automotive; imports from South Korea, Thailand"
        }
      ]
    },
    {
      "code": "3903",
      "name": "Polystyrene (PS)",
      "description": "Polymers of styrene, in primary forms",
      "tariffLines": [
        {
          "code": "390311",
          "name": "Expandable Polystyrene (EPS)",
          "description": "Polystyrene, expandable",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Packaging, insulation boards (thermocol); domestic production by Supreme Petrochem"
        },
        {
          "code": "390330",
          "name": "Acrylonitrile-Butadiene-Styrene (ABS)",
          "description": "Acrylonitrile-butadiene-styrene (ABS) copolymers",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Electronics, automotive, toys; imports from Taiwan, Korea, Japan"
        }
      ]
    },
    {
      "code": "3904",
      "name": "Polyvinyl Chloride (PVC)",
      "description": "Polymers of vinyl chloride or other halogenated olefins",
      "tariffLines": [
        {
          "code": "390410",
          "name": "PVC Suspension Grade",
          "description": "Polyvinyl chloride, not mixed with other substances, in suspension form",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Pipes, cables, profiles; domestic from Chemplast Sanmar, DCW; imports from USA, Taiwan"
        },
        {
          "code": "390461",
          "name": "Polytetrafluoroethylene (PTFE)",
          "description": "Polytetrafluoroethylene (PTFE)",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Chemical process equipment, seals, gaskets; imported from USA, Japan; Hindupur production"
        }
      ]
    },
    {
      "code": "3907",
      "name": "Polyethers and Epoxide Resins",
      "description": "Polyethers, polyesters, epoxide resins in primary forms",
      "tariffLines": [
        {
          "code": "390730",
          "name": "Epoxide Resins",
          "description": "Epoxide resins",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Two-pack adhesives, composite resins, PCB laminates; domestic production growing"
        },
        {
          "code": "390740",
          "name": "Polycarbonates (PC)",
          "description": "Polycarbonates",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Optical media, automotive lenses, glazing; import dependent from USA, Japan, Korea"
        },
        {
          "code": "390760",
          "name": "Polyethylene Terephthalate (PET)",
          "description": "Polyethylene terephthalate",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Bottle chips, polyester fiber; domestic production surplus; exports to Bangladesh, Nepal"
        },
        {
          "code": "390799",
          "name": "Other Polyesters",
          "description": "Other polyesters in primary forms",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "PBT, PETG, liquid crystal polymers; imported for engineering applications"
        }
      ]
    },
    {
      "code": "3908",
      "name": "Polyamides",
      "description": "Polyamides in primary forms",
      "tariffLines": [
        {
          "code": "390810",
          "name": "Polyamide-6 (PA6, Nylon-6)",
          "description": "Polyamide-6",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Engineering plastic, fibers; domestic from Liberty, Gujarat"
        },
        {
          "code": "390820",
          "name": "Polyamide-6,6 (PA66, Nylon-66)",
          "description": "Polyamide-6,6",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Engineering plastic for automotive; import dependent for hexamethylenediamine"
        }
      ]
    }
  ]
},
{
  "code": "52",
  "name": "Cotton",
  "description": "Cotton, yarn and thread, woven fabrics of cotton",
  "subheadings": [
    {
      "code": "5201",
      "name": "Raw Cotton",
      "description": "Cotton, not carded or combed",
      "tariffLines": [
        {
          "code": "520100",
          "name": "Raw Cotton",
          "description": "Cotton, not carded or combed",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Import of raw cotton limited; domestic production in Gujarat, Maharashtra, Andhra Pradesh"
        }
      ]
    },
    {
      "code": "5205",
      "name": "Cotton Yarn (Not Sewing Thread)",
      "description": "Cotton yarn (not sewing thread) containing 85% or more cotton",
      "tariffLines": [
        {
          "code": "520511",
          "name": "Single Cotton Yarn, >=85% cotton, >14nm",
          "description": "Single cotton yarn, >=85% cotton, not exceeding 14 nm",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Carded cotton yarn for weaving; domestic from Bhiwani, Surat, Ludhiana"
        },
        {
          "code": "520522",
          "name": "Single Cotton Yarn, >=85% cotton, 14-43nm",
          "description": "Single cotton yarn, >=85% cotton, exceeding 14 nm but not exceeding 43 nm",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Combed yarn for suiting, shirting; India exports to Bangladesh, Sri Lanka"
        },
        {
          "code": "520523",
          "name": "Single Cotton Yarn, >=85% cotton, 43-52nm",
          "description": "Single cotton yarn, >=85% cotton, exceeding 43 nm but not exceeding 52 nm",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Fine cotton yarn for export; competitive with Vietnam, Bangladesh"
        },
        {
          "code": "520524",
          "name": "Single Cotton Yarn, >=85% cotton, 52-80nm",
          "description": "Single cotton yarn, >=85% cotton, exceeding 52 nm but not exceeding 80 nm",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Super fine yarn for high quality fabrics"
        }
      ]
    },
    {
      "code": "5208",
      "name": "Woven Fabrics of Cotton, >=85%",
      "description": "Woven fabrics of cotton, containing 85% or more cotton",
      "tariffLines": [
        {
          "code": "520811",
          "name": "Plain Weave, >=85% Cotton, <=100g/m2",
          "description": "Plain weave, unbleached, >=85% cotton, not exceeding 100 g/m2",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "m2",
          "restricted": false,
          "notes": "Grey cloth, poplin for domestic market and exports"
        },
        {
          "code": "520812",
          "name": "Plain Weave, >=85% Cotton, >100-200g/m2",
          "description": "Plain weave, unbleached, >=85% cotton, exceeding 100 g/m2 but not exceeding 200 g/m2",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "m2",
          "restricted": false,
          "notes": "Shirting, bed sheet grey fabric; major export to Bangladesh, UAE"
        },
        {
          "code": "520821",
          "name": "Plain Weave, Bleached, >=85% Cotton, <=100g/m2",
          "description": "Plain weave, bleached, >=85% cotton, not exceeding 100 g/m2",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "m2",
          "restricted": false,
          "notes": "White fabric for garments, home textiles"
        },
        {
          "code": "520851",
          "name": "Plain Weave, Printed, >=85% Cotton, <=100g/m2",
          "description": "Plain weave, printed, >=85% cotton, not exceeding 100 g/m2",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "m2",
          "restricted": false,
          "notes": "Printed cotton fabric for garments; exports to Africa, Middle East"
        }
      ]
    }
  ]
},
{
  "code": "54",
  "name": "Man-Made Filaments",
  "description": "Man-made filament yarns, woven fabrics of man-made filament yarn",
  "subheadings": [
    {
      "code": "5402",
      "name": "Synthetic Filament Yarn",
      "description": "Synthetic filament yarn (not sewing thread), not for retail sale",
      "tariffLines": [
        {
          "code": "540211",
          "name": "High Tenacity Yarn of Nylon",
          "description": "Yarn of nylon or other polyamides, high tenacity",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Tyre cord, conveyor belt, fishing net; domestic from SRF, Ghumar"
        },
        {
          "code": "540219",
          "name": "Other Nylon Yarn",
          "description": "Yarn of nylon or other polyamides, not high tenacity",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "Textile yarn, fishing line; domestic production moderate"
        },
        {
          "code": "540233",
          "name": "Polyester Textured Yarn",
          "description": "Yarn of polyesters, textured",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "kg",
          "restricted": false,
          "notes": "POY, DTY for weaving, knitting; major domestic production; imports from China, Vietnam"
        }
      ]
    },
    {
      "code": "5407",
      "name": "Woven Fabrics of Synthetic Filament Yarn",
      "description": "Woven fabrics of synthetic filament yarn",
      "tariffLines": [
        {
          "code": "540710",
          "name": "Woven Fabric of High Tenacity Yarns",
          "description": "Woven fabrics of high tenacity yarn of nylon or polyamides",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "m2",
          "restricted": false,
          "notes": "Tyre fabric, conveyor belt fabric; domestic production"
        },
        {
          "code": "540761",
          "name": "Polyester Filament Woven Fabric",
          "description": "Other woven fabrics, containing 85% or more non-textured polyester filament",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "m2",
          "restricted": false,
          "notes": "Polyester filament fabric for sarees, dress material; Surat major production center"
        },
        {
          "code": "540769",
          "name": "Other Polyester Woven Fabrics",
          "description": "Other woven fabrics of polyester filament",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "2.5%",
          "cgstRate": "2.5%",
          "unit": "m2",
          "restricted": false,
          "notes": "Polyester blend fabrics for garments; exports to USA, Europe"
        }
      ]
    }
  ]
},
{
  "code": "61",
  "name": "Knitted or Crocheted Garments",
  "description": "Articles of apparel and clothing accessories, knitted or crocheted",
  "subheadings": [
    {
      "code": "6101",
      "name": "Men Overcoats, Jackets (Knitted)",
      "description": "Men overcoats, cloaks, anoraks, wind-jackets and similar articles, knitted",
      "tariffLines": [
        {
          "code": "610120",
          "name": "Cotton Mens Overcoats (Knitted)",
          "description": "Men's overcoats, cloaks, anoraks, wind-jackets, of cotton, knitted or crocheted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "T-shirt style jackets, sweatshirt jackets; Tirupur, Ludhiana production"
        },
        {
          "code": "610130",
          "name": "MMF Mens Overcoats (Knitted)",
          "description": "Men's overcoats, cloaks, anoraks, wind-jackets, of man-made fibres, knitted or crocheted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Polyester fleece jackets; growing exports"
        }
      ]
    },
    {
      "code": "6104",
      "name": "Women Suits, Jackets (Knitted)",
      "description": "Women's suits, jackets, dresses, skirts, divided skirts, trousers of knitted fabrics",
      "tariffLines": [
        {
          "code": "610431",
          "name": "Womens Suit Jackets of Wool (Knitted)",
          "description": "Women's jackets of wool or fine animal hair, knitted or crocheted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Cardigan style jackets; premium segment for exports to Europe, USA"
        },
        {
          "code": "610462",
          "name": "Womens Trousers of Cotton (Knitted)",
          "description": "Women's trousers, breeches and shorts, of cotton, knitted or crocheted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Track pants, leggings; Tirupur major export hub; major exports to USA, EU"
        }
      ]
    },
    {
      "code": "6105",
      "name": "Men's Shirts (Knitted)",
      "description": "Men's shirts, knitted or crocheted",
      "tariffLines": [
        {
          "code": "610510",
          "name": "Men's Shirts of Cotton (Knitted)",
          "description": "Men's shirts of cotton, knitted or crocheted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "T-shirts, polo shirts; major export item; Tirupur, Bangalore clusters; exports to USA, EU, Middle East"
        },
        {
          "code": "610590",
          "name": "Men's Shirts of Other Textiles (Knitted)",
          "description": "Men's shirts of other textile materials, knitted or crocheted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Polyester, viscose shirts; growing export to Africa"
        }
      ]
    },
    {
      "code": "6109",
      "name": "T-Shirts and Singlets (Knitted)",
      "description": "T-shirts, singlets and other vests, knitted or crocheted",
      "tariffLines": [
        {
          "code": "610910",
          "name": "T-Shirts of Cotton (Knitted)",
          "description": "T-shirts, singlets and other vests, of cotton, knitted or crocheted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "India top global exporter of cotton T-shirts; Tirupur is the knitting capital; exports to USA, EU, Japan; major brands include Gap, Zara"
        },
        {
          "code": "610990",
          "name": "T-Shirts of Other Textiles (Knitted)",
          "description": "T-shirts, singlets and other vests, of other textile materials, knitted or crocheted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "MMF, blended T-shirts; exports growing to USA, Europe"
        }
      ]
    }
  ]
},
{
  "code": "62",
  "name": "Non-Knitted Garments",
  "description": "Articles of apparel and clothing accessories, not knitted or crocheted",
  "subheadings": [
    {
      "code": "6201",
      "name": "Men Overcoats, Jackets (Woven)",
      "description": "Men's overcoats, cloaks, anoraks, wind-jackets and similar articles, woven",
      "tariffLines": [
        {
          "code": "620192",
          "name": "Men's Jackets of Cotton (Woven)",
          "description": "Men's jackets and blazers, of cotton, not knitted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Denim jackets, casual jackets; major export; Mumbai, Delhi production for exports to USA, EU"
        },
        {
          "code": "620193",
          "name": "Men's Jackets of MMF (Woven)",
          "description": "Men's jackets and blazers, of man-made fibres, not knitted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Polyester jackets; growing exports"
        }
      ]
    },
    {
      "code": "6203",
      "name": "Men's Suits, Trousers (Woven)",
      "description": "Men's suits, jackets, trousers, breeches of woven fabric",
      "tariffLines": [
        {
          "code": "620342",
          "name": "Men's Trousers and Breeches of Cotton (Woven)",
          "description": "Men's trousers, breeches and shorts, of cotton, not knitted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Denim jeans, formal trousers; major export; exports to USA, EU, UAE; major brands Levis, Pepe, Dickies sourced from India"
        },
        {
          "code": "620343",
          "name": "Men's Trousers and Breeches of MMF (Woven)",
          "description": "Men's trousers, breeches and shorts, of synthetic fibres, not knitted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Nylon trousers, track pants; exports to USA, Europe"
        }
      ]
    },
    {
      "code": "6204",
      "name": "Women's Suits, Trousers (Woven)",
      "description": "Women's suits, jackets, dresses, skirts, trousers of woven fabric",
      "tariffLines": [
        {
          "code": "620442",
          "name": "Women's Dresses of Cotton (Woven)",
          "description": "Women's dresses, of cotton, not knitted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Salwar kameez sets, kurtas; domestic market huge; some exports to Europe, USA"
        },
        {
          "code": "620462",
          "name": "Women's Trousers of Cotton (Woven)",
          "description": "Women's trousers, breeches and shorts, of cotton, not knitted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Denim jeans, casual trousers; exports to USA, EU, Middle East"
        }
      ]
    },
    {
      "code": "6205",
      "name": "Men's Shirts (Woven)",
      "description": "Men's shirts, woven",
      "tariffLines": [
        {
          "code": "620520",
          "name": "Men's Shirts of Cotton (Woven)",
          "description": "Men's shirts, of cotton, not knitted",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "5%",
          "cgstRate": "5%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Formal shirts, casual shirts; domestic production and exports; major buyers from USA, EU"
        }
      ]
    }
  ]
},
{
  "code": "84",
  "name": "Nuclear Reactors, Machinery and Parts",
  "description": "Nuclear reactors, boilers, machinery and mechanical appliances, parts thereof",
  "subheadings": [
    {
      "code": "8401",
      "name": "Nuclear Reactors and Parts",
      "description": "Nuclear reactors, fuel elements, machinery for isotope separation",
      "tariffLines": [
        {
          "code": "840110",
          "name": "Nuclear Reactors",
          "description": "Nuclear reactors",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Kudankulam nuclear power plant; imports from Russia, France"
        }
      ]
    },
    {
      "code": "8408",
      "name": "Compression-Ignition Engines",
      "description": "Compression-ignition internal combustion piston engines",
      "tariffLines": [
        {
          "code": "840820",
          "name": "Diesel Engines for Vehicles",
          "description": "Diesel engines for the propulsion of vehicles of heading 8701-8705",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Tractor, truck, bus engines; domestic from Ashok Leyland, Escorts; imports from China"
        },
        {
          "code": "840890",
          "name": "Other Diesel Engines",
          "description": "Other compression-ignition engines",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Generator sets, marine engines, construction equipment"
        }
      ]
    },
    {
      "code": "8409",
      "name": "Parts for Engines",
      "description": "Parts suitable for use with engines of heading 8408 or 8409",
      "tariffLines": [
        {
          "code": "840910",
          "name": "Aircraft Engine Parts",
          "description": "Parts for aircraft engines",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "kg",
          "restricted": false,
          "notes": "Aircraft engine components; MRO sector growing in India"
        },
        {
          "code": "840991",
          "name": "Parts for Spark-Ignition Engines",
          "description": "Parts suitable for use solely or principally with spark-ignition engines",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "kg",
          "restricted": false,
          "notes": "Pistons, rings, carburetors; domestic production in Pune, Chennai clusters"
        },
        {
          "code": "840999",
          "name": "Parts for Other Engines",
          "description": "Other parts for diesel and semi-diesel engines",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "kg",
          "restricted": false,
          "notes": "Fuel injection equipment, cylinder heads; growing domestic manufacturing"
        }
      ]
    },
    {
      "code": "8411",
      "name": "Turbo-Jets, Turbo-Propellers",
      "description": "Turbo-jets, turbo-propellers and other gas turbines",
      "tariffLines": [
        {
          "code": "841111",
          "name": "Turbo-Jets < 25 kN Thrust",
          "description": "Turbo-jets of a thrust not exceeding 25 kN",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Light aircraft jets; import dependent from USA, France"
        },
        {
          "code": "841112",
          "name": "Turbo-Jets > 25 kN Thrust",
          "description": "Turbo-jets of a thrust exceeding 25 kN",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Commercial aircraft engines; imports from USA, UK, France for Boeing, Airbus"
        }
      ]
    },
    {
      "code": "8413",
      "name": "Pumps for Liquids",
      "description": "Pumps for liquids, liquid elevators",
      "tariffLines": [
        {
          "code": "841319",
          "name": "Other Pumps with Measuring Device",
          "description": "Pumps fitted or designed to be fitted with a measuring device",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Fuel dispensing pumps, chemical metering pumps; domestic production in Vadodara"
        },
        {
          "code": "841350",
          "name": "Other Reciprocating Positive Displacement Pumps",
          "description": "Other reciprocating positive displacement pumps",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Hydraulic pumps, plunger pumps; domestic for industrial use"
        },
        {
          "code": "841370",
          "name": "Other Centrifugal Pumps",
          "description": "Other centrifugal pumps",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Submersible pumps, monoblock pumps; domestic production huge; Grundfos, KSB imports"
        }
      ]
    },
    {
      "code": "8414",
      "name": "Air and Vacuum Pumps",
      "description": "Air or vacuum pumps, compressors, fans, hoods",
      "tariffLines": [
        {
          "code": "841430",
          "name": "Compressors for Refrigeration",
          "description": "Compressors of a kind used in refrigerating equipment",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "AC compressors for room AC, freezer; domestic from Emerson, Danfoss; imports from China, Thailand"
        },
        {
          "code": "841451",
          "name": "Table Fans",
          "description": "Table, floor, wall, window, ceiling or roof fans with a built-in electric motor",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Plastic table fans, ceiling fans; domestic production from Crompton, Havells, Orient; exports to Africa, Middle East"
        },
        {
          "code": "841480",
          "name": "Other Air or Vacuum Pumps",
          "description": "Other air or vacuum pumps, other compressors",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Industrial compressors, blowers; domestic production growing"
        }
      ]
    },
    {
      "code": "8418",
      "name": "Refrigerators and Freezers",
      "description": "Refrigerators, freezers, heat pumps, air-conditioning machines",
      "tariffLines": [
        {
          "code": "841810",
          "name": "Combined Refrigerator-Freezers",
          "description": "Combined refrigerator-freezers, separate doors",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Double door frost-free refrigerators; domestic market leader: Samsung, LG, Godrej, Haier; exports growing"
        },
        {
          "code": "841821",
          "name": "Compression-Type Refrigerators",
          "description": "Compression-type refrigerators, household type",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Single door refrigerators; domestic manufacturing by Godrej, Samsung, LG; PLI scheme for AC and fridge manufacturing boosting exports"
        },
        {
          "code": "841850",
          "name": "Other Refrigerating Equipment",
          "description": "Other refrigerating equipment, chest freezers, display counters",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Cold rooms, commercial freezers, pharmaceutical cold chain; imports from China, Italy"
        }
      ]
    },
    {
      "code": "8422",
      "name": "Dish Washing Machines",
      "description": "Dish washing machines, filling, packing, wrapping machines",
      "tariffLines": [
        {
          "code": "842219",
          "name": "Other Dish Washing Machines",
          "description": "Dish washing machines other than household type",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Industrial dish washers for hotels, restaurants; imports from Italy, Germany"
        },
        {
          "code": "842230",
          "name": "Filling, Packing, Wrapping Machines",
          "description": "Machinery for filling, closing, sealing, labelling machines",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Bottling plants, pouch packing machines; domestic from Bosch, MM Group; imports from Germany, Italy"
        }
      ]
    },
    {
      "code": "8450",
      "name": "Household Washing Machines",
      "description": "Household or laundry-type washing machines",
      "tariffLines": [
        {
          "code": "845011",
          "name": "Fully-Automatic Washing Machines",
          "description": "Washing machines, fully-automatic, house-hold type",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Fully-automatic front load and top load washing machines; domestic production by LG, Samsung, Whirlpool, Godrej; PLI scheme boosting manufacturing"
        },
        {
          "code": "845012",
          "name": "Other Washing Machines with Centrifuge",
          "description": "Washing machines with built-in centrifugal dryer, not fully-automatic",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Semi-automatic washing machines; domestic production for mass market"
        }
      ]
    },
    {
      "code": "8471",
      "name": "Computers and Parts",
      "description": "Automatic data processing machines and units, magnetic readers",
      "tariffLines": [
        {
          "code": "847130",
          "name": "Portable Digital Computers",
          "description": "Portable digital automatic data processing machines, weighing not more than 10 kg",
          "indiaBasicDuty": "0%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Laptops, notebooks; PLI scheme for IT hardware attracting Apple, Dell, HP manufacturing; imports from China, Vietnam"
        },
        {
          "code": "847141",
          "name": "Other Digital Computers",
          "description": "Other digital data processing machines having in the same housing at least a central input unit and a central output unit",
          "indiaBasicDuty": "0%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Desktop computers, servers; domestic assembling growing"
        },
        {
          "code": "847150",
          "name": "Digital Processing Units",
          "description": "Digital processing units, other than those of sub-heading 847141 and 847149",
          "indiaBasicDuty": "0%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "CPU modules, server processors; import dominant"
        }
      ]
    }
  ]
},
{
  "code": "85",
  "name": "Electrical Machinery and Equipment",
  "description": "Electrical machinery, equipment, sound recorders, television image and sound recorders",
  "subheadings": [
    {
      "code": "8501",
      "name": "Electric Motors and Generators",
      "description": "Electric motors and generators (not generating sets)",
      "tariffLines": [
        {
          "code": "850110",
          "name": "Electric Motors <= 37.5W",
          "description": "Electric motors of an output not exceeding 37.5 W",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Small DC motors for toys, fans, appliances; domestic production in Bangalore, Hyderabad"
        },
        {
          "code": "850151",
          "name": "AC Motors Multiphase <= 750W",
          "description": "AC motors, multi-phase, of an output exceeding 37.5 W but not exceeding 750 W",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "AC motors for pumps, fans; domestic production in Coimbatore"
        },
        {
          "code": "850153",
          "name": "AC Motors Multiphase > 750W",
          "description": "AC motors, multi-phase, of an output exceeding 750 W",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Industrial motors, pump motors, compressor motors; domestic from ABB, Siemens India, Crompton; imports from China, Germany"
        }
      ]
    },
    {
      "code": "8504",
      "name": "Electrical Transformers and Converters",
      "description": "Electrical transformers, static converters, inductors",
      "tariffLines": [
        {
          "code": "850410",
          "name": "Ballasts for Discharge Lamps",
          "description": "Ballasts for discharge lamps or tubular neon lamps",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Tube light ballasts, HID lamp ballasts; domestic production"
        },
        {
          "code": "850421",
          "name": "Liquid Dielectric Transformers <= 650kVA",
          "description": "Liquid dielectric transformers, having a power handling capacity not exceeding 650 kVA",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Distribution transformers; domestic production by ABB, Crompton, BHEL; exports to Africa, SAARC"
        },
        {
          "code": "850431",
          "name": "Other Transformers <= 1kVA",
          "description": "Other transformers having a power handling capacity not exceeding 1 kVA",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Small transformers for electronics, phone chargers; domestic production large"
        },
        {
          "code": "850440",
          "name": "Static Converters",
          "description": "Static converters (for example, rectifiers)",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "SMPS, rectifiers, battery chargers; domestic for telecom, IT hardware; import dominant for high-end UPS"
        }
      ]
    },
    {
      "code": "8507",
      "name": "Electric Accumulators",
      "description": "Electric accumulators, including separators and parts thereof",
      "tariffLines": [
        {
          "code": "850710",
          "name": "Lead-Acid Accumulators <= 12V",
          "description": "Lead-acid electric accumulators for starting piston engines",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Car batteries, inverter batteries; domestic leaders Amara Raja, Exide, Amaron; exports to Africa, Middle East"
        },
        {
          "code": "850720",
          "name": "Other Lead-Acid Accumulators",
          "description": "Other lead-acid accumulators",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Industrial batteries, UPS batteries; domestic production"
        },
        {
          "code": "850760",
          "name": "Lithium-Ion Accumulators",
          "description": "Lithium-ion accumulators",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "EV batteries, mobile phone batteries, power banks; import dependent from China, South Korea, Japan; PLI scheme for ACC battery manufacturing in India"
        }
      ]
    },
    {
      "code": "8516",
      "name": "Electric Storage Water Heaters",
      "description": "Electric instantaneous or storage water heaters, immersion heaters",
      "tariffLines": [
        {
          "code": "851610",
          "name": "Electric Water Heaters",
          "description": "Electric instantaneous or storage water heaters and immersion heaters",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Storage water heaters, geysers; domestic from Racold, AO Smith, Havells; exports to Middle East, Africa"
        },
        {
          "code": "851621",
          "name": "Storage Radiators",
          "description": "Electric space heating apparatus having integral motors",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Oil filled radiators, fan heaters; domestic production growing"
        },
        {
          "code": "851629",
          "name": "Other Electric Space Heating Apparatus",
          "description": "Other electric space heating apparatus and electric soil heating apparatus",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Room heaters, radiant heaters; domestic from Nova, Orpat"
        },
        {
          "code": "851660",
          "name": "Electric Cooking Ranges",
          "description": "Other electrothermic appliances of a kind used for domestic purposes",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Electric cooktops, induction cookers; domestic market growing for induction stoves"
        }
      ]
    },
    {
      "code": "8517",
      "name": "Telephone Sets and Smartphones",
      "description": "Telephone sets, smartphones, telephone apparatus with cordless handsets",
      "tariffLines": [
        {
          "code": "851712",
          "name": "Telephones for Cellular Networks",
          "description": "Telephones for cellular networks or for other wireless networks (smartphones)",
          "indiaBasicDuty": "0%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Mobile phones, feature phones; PLI scheme driving manufacturing; Samsung, Apple, Xiaomi, Lava manufacturing in India; imports from China, Vietnam"
        },
        {
          "code": "851718",
          "name": "Other Telephone Sets",
          "description": "Other telephone sets, including telephones for cordless telephone systems",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Landline phones, cordless phones, intercom; domestic production"
        }
      ]
    },
    {
      "code": "8528",
      "name": "Television Receivers and Monitors",
      "description": "Television receivers, video monitors, video projectors",
      "tariffLines": [
        {
          "code": "852872",
          "name": "Color Television Receivers",
          "description": "Reception apparatus for television, color",
          "indiaBasicDuty": "15%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "LED, LCD, OLED TVs; domestic manufacturing by Samsung, LG, Sony, Xiaomi, TCL; PLI scheme boosting production; exports rising to Middle East, Africa"
        }
      ]
    }
  ]
},
{
  "code": "87",
  "name": "Vehicles, Tractors and Parts",
  "description": "Vehicles other than railway or tramway rolling-stock, parts and accessories thereof",
  "subheadings": [
    {
      "code": "8701",
      "name": "Tractors and Road Tractors",
      "description": "Tractors and road tractors for semi-trailers",
      "tariffLines": [
        {
          "code": "870191",
          "name": "Tractors <= 18kW (Not Agricultural)",
          "description": "Other tractors, not exceeding 18 kW",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Garden tractors, small tractors; imports from Italy, Japan"
        },
        {
          "code": "870194",
          "name": "Tractors > 75kW <= 130kW",
          "description": "Tractors exceeding 75 kW but not exceeding 130 kW",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Medium horsepower tractors for agriculture; domestic from Mahindra, TAFE, Escorts; export to Africa, Southeast Asia"
        },
        {
          "code": "870195",
          "name": "Tractors > 130kW",
          "description": "Tractors exceeding 130 kW",
          "indiaBasicDuty": "7.5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "High horsepower tractors for commercial farming; imports from USA, Europe"
        }
      ]
    },
    {
      "code": "8702",
      "name": "Public Transport Vehicles",
      "description": "Motor vehicles for the transport of ten or more persons",
      "tariffLines": [
        {
          "code": "870210",
          "name": "Diesel Bus >=10 Persons",
          "description": "Motor vehicles for the transport of ten or more persons with compression-ignition engine",
          "indiaBasicDuty": "15%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Diesel buses; domestic from Ashok Leyland, Tata Motors; local body buses, state transport buses"
        },
        {
          "code": "870240",
          "name": "Electric Bus >=10 Persons",
          "description": "Motor vehicles for the transport of ten or more persons with electric propulsion",
          "indiaBasicDuty": "15%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Electric buses; FAME scheme driving adoption; Tata, Ashok Leyland, PMI electroc; Chinese bus imports for fleet operators"
        }
      ]
    },
    {
      "code": "8703",
      "name": "Motor Cars and Vehicles",
      "description": "Motor cars and other motor vehicles principally designed for transport of persons",
      "tariffLines": [
        {
          "code": "870321",
          "name": "Motor Cars <= 1500cc Spark Ignition",
          "description": "Motor vehicles with spark-ignition engine of cylinder capacity not exceeding 1500 cc",
          "indiaBasicDuty": "60%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Small petrol cars (Hatchbacks like Maruti Alto, WagonR); finished vehicle imports restricted; CKD imports for luxury cars"
        },
        {
          "code": "870322",
          "name": "Motor Cars 1500-3000cc Spark Ignition",
          "description": "Motor vehicles with spark-ignition engine exceeding 1500 cc but not exceeding 3000 cc",
          "indiaBasicDuty": "60%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Mid-size petrol cars (Maruti Ciaz, Honda City); imports of CBU from Thailand, Indonesia for premium brands"
        },
        {
          "code": "870331",
          "name": "Motor Cars <= 1500cc Diesel",
          "description": "Motor vehicles with compression-ignition engine of cylinder capacity not exceeding 1500 cc",
          "indiaBasicDuty": "60%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Small diesel cars (Maruti Swift Dzire, Hyundai i20 Diesel); domestic production strong"
        },
        {
          "code": "870340",
          "name": "Motor Cars with Both Spark and Piston Engine",
          "description": "Motor vehicles with both spark-ignition and electric propulsion for transport of persons",
          "indiaBasicDuty": "60%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Hybrid cars (Toyota Innova Hycross, Honda City hybrid); growing segment in Indian market"
        },
        {
          "code": "870360",
          "name": "Motor Cars with Both Spark Ignition and Electric",
          "description": "Motor vehicles with both spark-ignition internal combustion engine and electric motor, not externally chargeable",
          "indiaBasicDuty": "60%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Strong hybrids; Toyota, Maruti strong in this segment"
        },
        {
          "code": "870380",
          "name": "Electric Motor Cars",
          "description": "Motor vehicles with only electric motor for propulsion",
          "indiaBasicDuty": "15%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Electric cars (Tata Tiago EV, Nexon EV, MG ZS EV, BYD Atto 3); FAME scheme subsidy; major push by government; imports from China, USA (Tesla)"
        }
      ]
    },
    {
      "code": "8704",
      "name": "Goods Vehicles",
      "description": "Motor vehicles for transport of goods",
      "tariffLines": [
        {
          "code": "870421",
          "name": "Goods Diesel <= 5 Tonnes",
          "description": "Motor vehicles for transport of goods with compression-ignition engine, GVW not exceeding 5 tonnes",
          "indiaBasicDuty": "30%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Small commercial vehicles (SCV), pickup trucks; domestic from Tata, Mahindra, Ashok Leyland; last mile delivery vans growing"
        },
        {
          "code": "870431",
          "name": "Goods Spark Ignition <= 5 Tonnes",
          "description": "Motor vehicles for transport of goods with spark-ignition engine, GVW not exceeding 5 tonnes",
          "indiaBasicDuty": "30%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Small petrol/LCNG goods vehicles; growing for city delivery"
        },
        {
          "code": "870422",
          "name": "Goods Diesel 5-20 Tonnes",
          "description": "Motor vehicles for transport of goods with compression-ignition engine, GVW exceeding 5 tonnes but not exceeding 20 tonnes",
          "indiaBasicDuty": "30%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Medium commercial vehicles (MCV), light trucks; domestic production dominant; exports to Africa, South Asia"
        },
        {
          "code": "870423",
          "name": "Goods Diesel > 20 Tonnes",
          "description": "Motor vehicles for transport of goods with compression-ignition engine, GVW exceeding 20 tonnes",
          "indiaBasicDuty": "30%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Heavy commercial vehicles (HCV), tractor-trailers; Ashok Leyland, Tata, Volvo trucks; highway logistics boom driving demand"
        }
      ]
    },
    {
      "code": "8708",
      "name": "Parts and Accessories of Motor Vehicles",
      "description": "Parts and accessories of the motor vehicles of headings 8701-8705",
      "tariffLines": [
        {
          "code": "870810",
          "name": "Bumpers and Parts",
          "description": "Bumpers and parts thereof",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "kg",
          "restricted": false,
          "notes": "Automotive bumpers; domestic production by Motherson, Lumax; exports growing"
        },
        {
          "code": "870829",
          "name": "Other Body Parts and Accessories",
          "description": "Other parts and accessories of bodies (including cabs)",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "kg",
          "restricted": false,
          "notes": "Door panels, instrument clusters, interior trim; major export hub for auto components; Motherson, Bosch, Valeo major players"
        },
        {
          "code": "870891",
          "name": "Radiators and Parts",
          "description": "Radiators and parts thereof",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "kg",
          "restricted": false,
          "notes": "Automotive radiators; domestic for OEM and after-market; exports to Europe, Asia"
        },
        {
          "code": "870899",
          "name": "Other Parts and Accessories",
          "description": "Other parts and accessories of vehicles",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "kg",
          "restricted": false,
          "notes": "Engine parts, chassis components, brake systems; India is global auto components hub; exports to USA, Europe, Japan; Bosch India, Motherson SMR, Endurance Technologies major exporters"
        }
      ]
    }
  ]
},
{
  "code": "90",
  "name": "Optical, Medical, Precision Instruments",
  "description": "Optical, photographic, cinematographic, measuring, checking, medical instruments and apparatus",
  "subheadings": [
    {
      "code": "9001",
      "name": "Optical Fibres and Cables",
      "description": "Optical fibres, optical fibre bundles and cables, sheets and plates of polarizing material",
      "tariffLines": [
        {
          "code": "900110",
          "name": "Optical Fibres",
          "description": "Optical fibres, optical fibre bundles and cables",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "kg",
          "restricted": false,
          "notes": "Fiber optic cables for telecom; domestic from Sterlite Tech, Finolex; PLI scheme for optical fiber; exports to Africa, Middle East"
        },
        {
          "code": "900120",
          "name": "Sheets and Plates of Polarizing Material",
          "description": "Sheets and plates of polarizing material",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "kg",
          "restricted": false,
          "notes": "LCD polarizers; import dependent from Japan, Korea"
        }
      ]
    },
    {
      "code": "9018",
      "name": "Medical Instruments",
      "description": "Instruments and appliances used in medical, surgical, dental or veterinary sciences",
      "tariffLines": [
        {
          "code": "901811",
          "name": "Electro-Cardiographs",
          "description": "Electro-cardiographs",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "ECG machines; domestic from Philips India, Mindray; exports to Africa, Southeast Asia"
        },
        {
          "code": "901812",
          "name": "Ultrasonic Scanning Apparatus",
          "description": "Ultrasonic scanning apparatus",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Ultrasound machines, color doppler; imports dominant (GE, Philips, Siemens); domestic startups emerging"
        },
        {
          "code": "901813",
          "name": "Magnetic Resonance Imaging Apparatus",
          "description": "Magnetic resonance imaging apparatus",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "MRI machines; very high import from USA, Germany, Japan; domestic manufacturing under PLI scheme"
        },
        {
          "code": "901814",
          "name": "Scintigraphic Apparatus",
          "description": "Scintigraphic apparatus",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Gamma cameras for nuclear medicine; imports from USA, Israel"
        },
        {
          "code": "901820",
          "name": "Ultra-Violet or Infra-Red Ray Apparatus",
          "description": "Ultra-violet or infra-red ray apparatus",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "UV sterilizers, IR therapy devices; domestic production growing"
        },
        {
          "code": "901890",
          "name": "Other Medical Instruments",
          "description": "Other instruments and appliances used in medical, surgical sciences",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Surgical instruments, catheters, stents, orthopedic implants; India emerging as medtech hub; major exports to USA, Europe; Suture India, Trivitron, Poly Medicure major players; imports from China, Germany"
        }
      ]
    },
    {
      "code": "9021",
      "name": "Orthopaedic Appliances",
      "description": "Orthopaedic appliances, artificial parts of the body, hearing aids, pacemakers",
      "tariffLines": [
        {
          "code": "902110",
          "name": "Orthopaedic Appliances",
          "description": "Orthopaedic appliances, including crutches, surgical belts, trusses",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Orthopedic implants, knee replacements, hip replacements; domestic from DePuy India, Stryker; imports from USA, Switzerland for premium implants"
        },
        {
          "code": "902121",
          "name": "Artificial Teeth",
          "description": "Artificial teeth and parts and accessories thereof",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Dental prosthetics, crowns; domestic production moderate"
        },
        {
          "code": "902131",
          "name": "Artificial Joints",
          "description": "Artificial joints and parts and accessories thereof",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Knee implants, hip implants; India market growing 15 percent annually; imports from USA, Germany"
        },
        {
          "code": "902140",
          "name": "Hearing Aids",
          "description": "Hearing aids, excluding parts and accessories",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Hearing aids; import dominant (Signia, Phonak, Oticon); domestic startup ecosystem emerging"
        }
      ]
    },
    {
      "code": "9022",
      "name": "X-Ray and Beta-Gamma Ray Apparatus",
      "description": "Apparatus based on X-ray, alpha, beta or gamma radiation",
      "tariffLines": [
        {
          "code": "902212",
          "name": "CT Scanners",
          "description": "Computed tomography apparatus",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "CT scan machines; heavily import dependent from USA, Germany, Japan; domestic assembly under PLI"
        },
        {
          "code": "902214",
          "name": "Other X-Ray Apparatus",
          "description": "Other medical, surgical or veterinary apparatus using X-rays",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "X-ray machines, mammography units; domestic from Allengers, Shimadzu India; exports to Africa, Southeast Asia"
        },
        {
          "code": "902219",
          "name": "X-Ray Apparatus for Other Uses",
          "description": "Apparatus using X-rays for other than medical, surgical or veterinary use",
          "indiaBasicDuty": "5%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Industrial X-ray machines, security scanners; domestic production for airport security"
        }
      ]
    },
    {
      "code": "9028",
      "name": "Gas, Liquid, Electricity Meters",
      "description": "Gas, liquid or electricity supply or production meters",
      "tariffLines": [
        {
          "code": "902820",
          "name": "Liquid Meters",
          "description": "Liquid meters",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Water meters; domestic from Apex, Zenner; government smart city projects driving demand"
        },
        {
          "code": "902830",
          "name": "Electricity Meters",
          "description": "Electricity meters",
          "indiaBasicDuty": "10%",
          "indiaPrefDuty": "0%",
          "sgstRate": "9%",
          "cgstRate": "9%",
          "unit": "pcs",
          "restricted": false,
          "notes": "Energy meters, smart meters; domestic from HPL, Secure; government UJALA scheme promoting smart meters; imports from China"
        }
      ]
    }
  ]
},

];

export function findHSCode(query: string): HSChapter[] { const q = query.toLowerCase(); return hsCodeTree.filter(ch => ch.name.toLowerCase().includes(q) || ch.code.includes(query)); }
export function getHSCodeDetails(code: string): HSTariffLine | null { for (const ch of hsCodeTree) { for (const sub of ch.subheadings) { const found = sub.tariffLines.find(t => t.code === code); if (found) return found; } } return null; }
