import { readFile } from "fs/promises"
import path from "path"

import { CreateInventoryLevelInput, ExecArgs } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils"
import {
  createApiKeysWorkflow,
  createCollectionsWorkflow,
  createInventoryLevelsWorkflow,
  createProductCategoriesWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createSalesChannelsWorkflow,
  createShippingOptionsWorkflow,
  createShippingProfilesWorkflow,
  createStockLocationsWorkflow,
  createTaxRegionsWorkflow,
  linkSalesChannelsToApiKeyWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
  updateSalesChannelsWorkflow,
  updateStoresWorkflow,
  uploadFilesWorkflow,
} from "@medusajs/medusa/core-flows"

const STORE_NAME = "Bilal Shop"
const SALES_CHANNEL_NAME = "Boutique en ligne Bilal Shop"
const CURRENCY = "mad"
const COUNTRY = "ma"
const OPTION_TITLE = "Conditionnement"
const FREE_DELIVERY_THRESHOLD = 300
const DELIVERY_PRICE = 15
const IMAGES_DIR = path.join(process.cwd(), "src", "scripts", "seed-images")

type SeedVariant = {
  label: string
  price: number
  sku: string
  stock: number
}

type SeedProduct = {
  title: string
  subtitle: string
  handle: string
  description: string
  category: string
  image: string
  featured?: boolean
  originCountry?: string
  variants: SeedVariant[]
}

const categories = [
  {
    name: "Fruits & Légumes",
    handle: "fruits-legumes",
    description: "Fruits et légumes frais, choisis chaque matin.",
  },
  {
    name: "Épicerie salée",
    handle: "epicerie-salee",
    description: "Huiles, céréales, légumineuses et conserves du quotidien.",
  },
  {
    name: "Épicerie sucrée",
    handle: "epicerie-sucree",
    description: "Dattes, miel, amlou et douceurs pour le goûter.",
  },
  {
    name: "Thé, Café & Épices",
    handle: "the-cafe-epices",
    description: "Thé vert, café moulu et épices pour la cuisine marocaine.",
  },
  {
    name: "Crèmerie & Œufs",
    handle: "cremerie-oeufs",
    description: "Lait, œufs et produits frais.",
  },
  {
    name: "Boissons",
    handle: "boissons",
    description: "Eaux, jus et boissons pour toute la famille.",
  },
]

/**
 * Catalogue de démonstration. Les prix sont indicatifs, exprimés en dirhams
 * TTC, et doivent être remplacés par les tarifs réels du magasin.
 */
const products: SeedProduct[] = [
  {
    title: "Tomates rondes",
    subtitle: "Le kilo",
    handle: "tomates-rondes",
    description:
      "Tomates rondes fermes et parfumées, idéales pour les salades, les tajines et la sauce maison.",
    category: "fruits-legumes",
    image: "tomates.jpg",
    featured: true,
    originCountry: "ma",
    variants: [{ label: "1 kg", price: 7, sku: "FL-TOMATE-1KG", stock: 80 }],
  },
  {
    title: "Pommes de terre",
    subtitle: "Le kilo ou le sac de 5 kg",
    handle: "pommes-de-terre",
    description:
      "Pommes de terre à chair ferme, parfaites pour les frites, la purée et les plats mijotés.",
    category: "fruits-legumes",
    image: "pommes-de-terre.jpg",
    featured: true,
    originCountry: "ma",
    variants: [
      { label: "1 kg", price: 6, sku: "FL-PDT-1KG", stock: 120 },
      { label: "Sac de 5 kg", price: 27, sku: "FL-PDT-5KG", stock: 40 },
    ],
  },
  {
    title: "Oranges à jus",
    subtitle: "Le kilo ou le filet de 3 kg",
    handle: "oranges-a-jus",
    description:
      "Oranges juteuses et sucrées, à presser le matin ou à déguster en quartiers.",
    category: "fruits-legumes",
    image: "oranges.jpg",
    featured: true,
    originCountry: "ma",
    variants: [
      { label: "1 kg", price: 6, sku: "FL-ORANGE-1KG", stock: 100 },
      { label: "Filet de 3 kg", price: 16, sku: "FL-ORANGE-3KG", stock: 40 },
    ],
  },
  {
    title: "Bananes",
    subtitle: "Le kilo",
    handle: "bananes",
    description:
      "Bananes mûres à point, pour le petit-déjeuner, le goûter ou les jus.",
    category: "fruits-legumes",
    image: "bananes.jpg",
    featured: true,
    variants: [{ label: "1 kg", price: 13, sku: "FL-BANANE-1KG", stock: 60 }],
  },
  {
    title: "Huile d'olive extra vierge",
    subtitle: "Bouteille de 50 cl ou 1 L",
    handle: "huile-olive-extra-vierge",
    description:
      "Huile d'olive extra vierge, première pression à froid. Fruitée et douce, pour la cuisine comme pour l'assaisonnement.",
    category: "epicerie-salee",
    image: "huile-olive.jpg",
    featured: true,
    originCountry: "ma",
    variants: [
      { label: "50 cl", price: 48, sku: "ES-HUILE-50CL", stock: 50 },
      { label: "1 L", price: 89, sku: "ES-HUILE-1L", stock: 50 },
    ],
  },
  {
    title: "Couscous moyen",
    subtitle: "Paquet de 1 kg",
    handle: "couscous-moyen",
    description:
      "Semoule de blé dur calibre moyen, pour le couscous du vendredi et les salades.",
    category: "epicerie-salee",
    image: "couscous.jpg",
    featured: true,
    originCountry: "ma",
    variants: [{ label: "1 kg", price: 16, sku: "ES-COUSCOUS-1KG", stock: 90 }],
  },
  {
    title: "Lentilles vertes",
    subtitle: "Sachet de 500 g ou 1 kg",
    handle: "lentilles-vertes",
    description:
      "Lentilles vertes triées, à cuisiner en soupe, en salade ou en plat mijoté.",
    category: "epicerie-salee",
    image: "lentilles.jpg",
    featured: true,
    variants: [
      { label: "500 g", price: 14, sku: "ES-LENTILLE-500G", stock: 70 },
      { label: "1 kg", price: 26, sku: "ES-LENTILLE-1KG", stock: 50 },
    ],
  },
  {
    title: "Olives noires façon marocaine",
    subtitle: "Barquette de 250 g ou 500 g",
    handle: "olives-noires",
    description:
      "Olives noires séchées au sel, charnues et relevées, à servir à table ou dans les tajines.",
    category: "epicerie-salee",
    image: "olives-noires.jpg",
    featured: true,
    originCountry: "ma",
    variants: [
      { label: "250 g", price: 15, sku: "ES-OLIVE-250G", stock: 60 },
      { label: "500 g", price: 28, sku: "ES-OLIVE-500G", stock: 40 },
    ],
  },
  {
    title: "Dattes Majhoul",
    subtitle: "Boîte de 500 g ou 1 kg",
    handle: "dattes-majhoul",
    description:
      "Dattes Majhoul charnues et fondantes, à offrir ou à partager autour d'un thé.",
    category: "epicerie-sucree",
    image: "dattes-majhoul.jpg",
    originCountry: "ma",
    variants: [
      { label: "500 g", price: 75, sku: "SU-DATTE-500G", stock: 40 },
      { label: "1 kg", price: 140, sku: "SU-DATTE-1KG", stock: 25 },
    ],
  },
  {
    title: "Miel de fleurs",
    subtitle: "Pot de 250 g ou 500 g",
    handle: "miel-de-fleurs",
    description:
      "Miel toutes fleurs, doux et doré, pour les crêpes, le thé et la pâtisserie.",
    category: "epicerie-sucree",
    image: "miel.jpg",
    originCountry: "ma",
    variants: [
      { label: "250 g", price: 55, sku: "SU-MIEL-250G", stock: 40 },
      { label: "500 g", price: 100, sku: "SU-MIEL-500G", stock: 25 },
    ],
  },
  {
    title: "Amlou aux amandes",
    subtitle: "Pot de 200 g",
    handle: "amlou-aux-amandes",
    description:
      "Pâte à tartiner traditionnelle aux amandes grillées, huile d'argan et miel.",
    category: "epicerie-sucree",
    image: "amlou.jpg",
    originCountry: "ma",
    variants: [{ label: "200 g", price: 70, sku: "SU-AMLOU-200G", stock: 30 }],
  },
  {
    title: "Thé vert en grains",
    subtitle: "Boîte de 200 g ou 500 g",
    handle: "the-vert-en-grains",
    description:
      "Thé vert en grains pour préparer le thé à la menthe, corsé et parfumé.",
    category: "the-cafe-epices",
    image: "the-vert.jpg",
    variants: [
      { label: "200 g", price: 22, sku: "TC-THE-200G", stock: 80 },
      { label: "500 g", price: 50, sku: "TC-THE-500G", stock: 40 },
    ],
  },
  {
    title: "Café moulu",
    subtitle: "Paquet de 250 g",
    handle: "cafe-moulu",
    description:
      "Café torréfié et moulu, équilibré et aromatique, pour cafetière ou moka.",
    category: "the-cafe-epices",
    image: "cafe-moulu.jpg",
    variants: [{ label: "250 g", price: 35, sku: "TC-CAFE-250G", stock: 60 }],
  },
  {
    title: "Ras el hanout",
    subtitle: "Sachet de 100 g",
    handle: "ras-el-hanout",
    description:
      "Mélange d'épices marocain pour tajines, couscous et viandes grillées.",
    category: "the-cafe-epices",
    image: "ras-el-hanout.jpg",
    originCountry: "ma",
    variants: [{ label: "100 g", price: 18, sku: "TC-RAS-100G", stock: 70 }],
  },
  {
    title: "Lait entier UHT",
    subtitle: "Brique de 1 L ou pack de 6",
    handle: "lait-entier-uht",
    description:
      "Lait entier longue conservation, pour le petit-déjeuner et la cuisine.",
    category: "cremerie-oeufs",
    image: "lait.jpg",
    variants: [
      { label: "1 L", price: 9.5, sku: "CR-LAIT-1L", stock: 150 },
      { label: "Pack de 6 x 1 L", price: 54, sku: "CR-LAIT-6L", stock: 40 },
    ],
  },
  {
    title: "Œufs frais",
    subtitle: "Boîte de 6, de 12 ou plateau de 30",
    handle: "oeufs-frais",
    description:
      "Œufs frais de calibre moyen, livrés avec soin dans leur boîte.",
    category: "cremerie-oeufs",
    image: "oeufs.jpg",
    originCountry: "ma",
    variants: [
      { label: "Boîte de 6", price: 9, sku: "CR-OEUF-6", stock: 60 },
      { label: "Boîte de 12", price: 17, sku: "CR-OEUF-12", stock: 60 },
      { label: "Plateau de 30", price: 40, sku: "CR-OEUF-30", stock: 30 },
    ],
  },
  {
    title: "Eau minérale",
    subtitle: "Bouteille de 1,5 L ou pack de 6",
    handle: "eau-minerale",
    description: "Eau minérale naturelle plate, en bouteille de 1,5 L.",
    category: "boissons",
    image: "eau-minerale.jpg",
    variants: [
      { label: "1,5 L", price: 6, sku: "BO-EAU-1L5", stock: 200 },
      { label: "Pack de 6 x 1,5 L", price: 33, sku: "BO-EAU-6X1L5", stock: 60 },
    ],
  },
  {
    title: "Jus d'orange",
    subtitle: "Bouteille de 1 L",
    handle: "jus-d-orange",
    description: "Jus d'orange sans sucres ajoutés, à servir bien frais.",
    category: "boissons",
    image: "jus-orange.jpg",
    variants: [{ label: "1 L", price: 18, sku: "BO-JUS-1L", stock: 60 }],
  },
]

export default async function seedBilalShop({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const link = container.resolve(ContainerRegistrationKeys.LINK)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const fulfillmentModuleService = container.resolve(Modules.FULFILLMENT)
  const salesChannelModuleService = container.resolve(Modules.SALES_CHANNEL)
  const storeModuleService = container.resolve(Modules.STORE)
  const regionModuleService = container.resolve(Modules.REGION)

  const existingRegions = await regionModuleService.listRegions({
    name: "Maroc",
  })

  if (existingRegions.length) {
    logger.info(
      "La région « Maroc » existe déjà : la boutique est déjà initialisée, rien à faire."
    )
    return
  }

  logger.info("Bilal Shop · configuration de la boutique…")
  const [store] = await storeModuleService.listStores()
  let [salesChannel] = await salesChannelModuleService.listSalesChannels({})

  if (!salesChannel) {
    const { result } = await createSalesChannelsWorkflow(container).run({
      input: { salesChannelsData: [{ name: SALES_CHANNEL_NAME }] },
    })
    salesChannel = result[0]
  } else {
    await updateSalesChannelsWorkflow(container).run({
      input: {
        selector: { id: salesChannel.id },
        update: {
          name: SALES_CHANNEL_NAME,
          description: "Site de commande en ligne de Bilal Shop",
        },
      },
    })
  }

  await updateStoresWorkflow(container).run({
    input: {
      selector: { id: store.id },
      update: {
        name: STORE_NAME,
        supported_currencies: [
          { currency_code: CURRENCY, is_default: true, is_tax_inclusive: true },
        ],
        default_sales_channel_id: salesChannel.id,
      },
    },
  })

  logger.info("Bilal Shop · région Maroc (dirham, paiement à la livraison)…")
  const { result: regionResult } = await createRegionsWorkflow(container).run({
    input: {
      regions: [
        {
          name: "Maroc",
          currency_code: CURRENCY,
          countries: [COUNTRY],
          payment_providers: ["pp_system_default"],
          is_tax_inclusive: true,
        },
      ],
    },
  })
  const region = regionResult[0]

  await createTaxRegionsWorkflow(container).run({
    input: [{ country_code: COUNTRY, provider_id: "tp_system" }],
  })

  await updateStoresWorkflow(container).run({
    input: {
      selector: { id: store.id },
      update: { default_region_id: region.id },
    },
  })

  logger.info("Bilal Shop · magasin de Tanger…")
  const { result: stockLocationResult } = await createStockLocationsWorkflow(
    container
  ).run({
    input: {
      locations: [
        {
          name: "Bilal Shop Tanger",
          address: {
            address_1: "RDC n° 10, Centre commercial MCSS",
            address_2: "Rue Aicha Moussafer",
            city: "Tanger",
            country_code: "MA",
          },
        },
      ],
    },
  })
  const stockLocation = stockLocationResult[0]

  await updateStoresWorkflow(container).run({
    input: {
      selector: { id: store.id },
      update: { default_location_id: stockLocation.id },
    },
  })

  await link.create({
    [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
    [Modules.FULFILLMENT]: { fulfillment_provider_id: "manual_manual" },
  })

  logger.info("Bilal Shop · livraison à domicile et retrait en magasin…")
  const shippingProfiles = await fulfillmentModuleService.listShippingProfiles({
    type: "default",
  })
  let shippingProfile = shippingProfiles[0]

  if (!shippingProfile) {
    const { result } = await createShippingProfilesWorkflow(container).run({
      input: { data: [{ name: "Profil par défaut", type: "default" }] },
    })
    shippingProfile = result[0]
  }

  const deliverySet = await fulfillmentModuleService.createFulfillmentSets({
    name: "Livraison à domicile",
    type: "shipping",
    service_zones: [
      {
        name: "Tanger et environs",
        geo_zones: [{ country_code: COUNTRY, type: "country" }],
      },
    ],
  })

  const pickupSet = await fulfillmentModuleService.createFulfillmentSets({
    name: "Retrait en magasin",
    type: "pickup",
    service_zones: [
      {
        name: "Magasin de Tanger",
        geo_zones: [{ country_code: COUNTRY, type: "country" }],
      },
    ],
  })

  await link.create([
    {
      [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
      [Modules.FULFILLMENT]: { fulfillment_set_id: deliverySet.id },
    },
    {
      [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
      [Modules.FULFILLMENT]: { fulfillment_set_id: pickupSet.id },
    },
  ])

  const storeRules = [
    { attribute: "enabled_in_store", value: "true", operator: "eq" as const },
    { attribute: "is_return", value: "false", operator: "eq" as const },
  ]

  await createShippingOptionsWorkflow(container).run({
    input: [
      {
        name: "Livraison à domicile",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: deliverySet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Livraison à domicile",
          description: "Livraison à Tanger, le jour même ou le lendemain.",
          code: "livraison-domicile",
        },
        prices: [
          { currency_code: CURRENCY, amount: DELIVERY_PRICE },
          {
            currency_code: CURRENCY,
            amount: 0,
            rules: [
              {
                attribute: "item_total",
                operator: "gte",
                value: FREE_DELIVERY_THRESHOLD,
              },
            ],
          },
        ],
        rules: storeRules,
      },
      {
        name: "Retrait en magasin",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: pickupSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Retrait en magasin",
          description: "Commande à récupérer au magasin de Tanger.",
          code: "retrait-magasin",
        },
        prices: [{ currency_code: CURRENCY, amount: 0 }],
        rules: storeRules,
      },
    ],
  })

  await linkSalesChannelsToStockLocationWorkflow(container).run({
    input: { id: stockLocation.id, add: [salesChannel.id] },
  })

  logger.info("Bilal Shop · clé publique de la boutique en ligne…")
  const { data: existingKeys } = await query.graph({
    entity: "api_key",
    fields: ["id", "token"],
    filters: { type: "publishable" },
  })
  let publishableKey = existingKeys?.[0] as
    | { id: string; token: string }
    | undefined

  if (!publishableKey) {
    const { result } = await createApiKeysWorkflow(container).run({
      input: {
        api_keys: [
          { title: "Boutique en ligne", type: "publishable", created_by: "" },
        ],
      },
    })
    publishableKey = result[0] as { id: string; token: string }
  }

  await linkSalesChannelsToApiKeyWorkflow(container).run({
    input: { id: publishableKey.id, add: [salesChannel.id] },
  })

  logger.info("Bilal Shop · rayons et catalogue de démonstration…")
  const { result: categoryResult } = await createProductCategoriesWorkflow(
    container
  ).run({
    input: {
      product_categories: categories.map((category, index) => ({
        ...category,
        is_active: true,
        is_internal: false,
        rank: index,
      })),
    },
  })
  const categoryIdByHandle = new Map(
    categoryResult.map((category) => [category.handle, category.id])
  )

  const { result: collectionResult } = await createCollectionsWorkflow(
    container
  ).run({
    input: {
      collections: [{ title: "Les indispensables", handle: "indispensables" }],
    },
  })
  const featuredCollection = collectionResult[0]

  const imageFiles = await Promise.all(
    products.map(async (product) => ({
      filename: product.image,
      mimeType: "image/jpeg",
      content: (await readFile(path.join(IMAGES_DIR, product.image))).toString(
        "base64"
      ),
      access: "public" as const,
    }))
  )
  const { result: uploadedFiles } = await uploadFilesWorkflow(container).run({
    input: { files: imageFiles },
  })
  const imageUrlByProduct = new Map(
    products.map((product, index) => [product.handle, uploadedFiles[index].url])
  )

  await createProductsWorkflow(container).run({
    input: {
      products: products.map((product) => {
        const imageUrl = imageUrlByProduct.get(product.handle)!

        return {
          title: product.title,
          subtitle: product.subtitle,
          handle: product.handle,
          description: product.description,
          status: ProductStatus.PUBLISHED,
          category_ids: [categoryIdByHandle.get(product.category)!],
          collection_id: product.featured ? featuredCollection.id : undefined,
          origin_country: product.originCountry,
          shipping_profile_id: shippingProfile.id,
          thumbnail: imageUrl,
          images: [{ url: imageUrl }],
          options: [
            {
              title: OPTION_TITLE,
              values: product.variants.map((variant) => variant.label),
            },
          ],
          variants: product.variants.map((variant) => ({
            title: variant.label,
            sku: variant.sku,
            manage_inventory: true,
            options: { [OPTION_TITLE]: variant.label },
            prices: [{ currency_code: CURRENCY, amount: variant.price }],
          })),
          sales_channels: [{ id: salesChannel.id }],
        }
      }),
    },
  })

  logger.info("Bilal Shop · stocks du magasin…")
  const stockBySku = new Map(
    products.flatMap((product) =>
      product.variants.map((variant) => [variant.sku, variant.stock] as const)
    )
  )
  const { data: inventoryItems } = await query.graph({
    entity: "inventory_item",
    fields: ["id", "sku"],
  })
  const inventoryLevels: CreateInventoryLevelInput[] = inventoryItems.map(
    (inventoryItem) => ({
      location_id: stockLocation.id,
      inventory_item_id: inventoryItem.id,
      stocked_quantity: stockBySku.get(inventoryItem.sku ?? "") ?? 50,
    })
  )

  await createInventoryLevelsWorkflow(container).run({
    input: { inventory_levels: inventoryLevels },
  })

  logger.info("Bilal Shop · boutique initialisée.")
  logger.info(`Clé publique de la boutique : ${publishableKey.token}`)
}
