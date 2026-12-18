import { getBlogRouteSlug } from "@/lib/blog-links";
import {
  buildBlogJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  SITE_URL,
  buildUnifiedServiceJsonLd,
} from "@/lib/seo";
import type { Blog, Service } from "@/types/content";

// Maps each route to its JSON-LD file in /schema-json (copy that folder into your project, e.g. /src/schema-json)
const SCHEMA_FILES: Record<string, string> = {
  '/': 'home',
  '/aboutus': 'about',
  '/contactus': 'contactus',
  '/services': 'services',
  '/services/reconstructive/onco-reconstruction': 'service-onco-reconstruction',
  '/services/reconstructive/breast-reconstruction': 'service-breast-reconstruction',
  '/services/reconstructive/trauma-reconstruction': 'service-trauma-reconstruction',
  '/services/reconstructive/hand-surgery': 'service-hand-surgery',
  '/services/reconstructive/microvascular-surgery': 'service-microvascular-surgery',
  '/services/reconstructive/maxillofacial-trauma': 'service-maxillofacial-trauma',
  '/services/reconstructive/facial-plastic-surgery': 'service-facial-plastic-surgery',
  '/services/cosmetic/breast-augmentation': 'service-breast-augmentation',
  '/services/cosmetic/breast-reduction': 'service-breast-reduction',
  '/services/cosmetic/breast-lift': 'service-breast-lift',
  '/services/cosmetic/rhinoplasty': 'service-rhinoplasty',
  '/services/cosmetic/tummy-tuck': 'service-tummy-tuck',
  '/services/cosmetic/body-lipocontouring': 'service-body-lipocontouring',
  '/services/cosmetic/gynecomastia-reduction': 'service-gynecomastia-reduction',
  '/plastic-surgeon-banjarahills': 'location-banjarahills',
  '/blog': 'blog',
  '/blog/breast-reconstruction-surgery': 'blog-breast-reconstruction-surgery',
  '/blog/breast-reconstruction-after-mastectomy': 'blog-breast-reconstruction-after-mastectomy',
  '/blog/why-dimple-creation-is-popular': 'blog-why-dimple-creation-is-popular',
  '/blog/buccal-fat-removal': 'blog-buccal-fat-removal',
  '/blog/lip-reduction-surgery': 'blog-lip-reduction-surgery',
  '/blog/face-slimming-without-filters': 'blog-face-slimming-without-filters',
  '/blog/natural-vs-artificial-dimples': 'blog-natural-vs-artificial-dimples',
  '/blog/from-baby-face-to-bold-look-buccal': 'blog-from-baby-face-to-bold-look-buccal',
  '/blog/slim-face-confident-smile': 'blog-slim-face-confident-smile',
  '/blog/breast-reconstruction-surgery-in-banjarahills': 'blog-breast-reconstruction-surgery-in-banjarahills',
  '/blog/breast-reduction-surgery-in-hyderabad': 'blog-breast-reduction-surgery-in-hyderabad',
  '/blog/breast-augmentation-in-hyderabad': 'blog-breast-augmentation-in-hyderabad',
  '/blog/breast-lift-surgery-mastopexy-in-banjarahills': 'blog-breast-lift-surgery-mastopexy-in-banjarahills',
  '/blog/breast-reconstruction-after-mastectomy-in-hyderabad': 'blog-breast-reconstruction-after-mastectomy-in-hyderabad',
  '/blog/how-much-does-breast-augmentation-cost-in-hyderabad': 'blog-how-much-does-breast-augmentation-cost-in-hyderabad',
  '/blog/breast-reduction-recovery-guide-week-by-week': 'blog-breast-reduction-recovery-guide-week-by-week',
  '/blog/5-signs-you-may-need-breast-reduction-surgery': 'blog-5-signs-you-may-need-breast-reduction-surgery',
  '/blog/nipple-reconstruction-after-mastectomy': 'blog-nipple-reconstruction-after-mastectomy',
  '/blog/breast-surgery-and-breastfeeding': 'blog-breast-surgery-and-breastfeeding',
  '/blog/oncoplastic-breast-surgery-in-hyderabad': 'blog-oncoplastic-breast-surgery-in-hyderabad',
  '/blog/breast-surgery-myths-vs-facts': 'blog-breast-surgery-myths-vs-facts',
  '/blog/hernia-repair-with-tummy-tuck': 'blog-hernia-repair-with-tummy-tuck',
  '/blog/implant-vs-flap-breast-reconstruction-which-is-right-for-you': 'blog-implant-vs-flap-breast-reconstruction-which-is-right-for-you',
  '/blog/what-is-delayed-breast-reconstruction-a-surgeon-explains': 'blog-what-is-delayed-breast-reconstruction-a-surgeon-explains',
  '/blog/skin-graft-complications-causes-warning-signs-and-how-to-avoid-them': 'blog-skin-graft-complications-causes-warning-signs-and-how-to-avoid-them',
  '/blog/ear-lobe-reduction-surgery-procedure-benefits-recovery-and-cost': 'blog-ear-lobe-reduction-surgery-procedure-benefits-recovery-and-cost',
  '/blog/finger-tip-injury-when-should-you-see-a-doctor': 'blog-finger-tip-injury-when-should-you-see-a-doctor',
  '/blog/breast-reduction-candidate-hyderabad': 'blog-breast-reduction-candidate-hyderabad',
  '/blog/breast-reduction-procedure-scars-hyderabad': 'blog-breast-reduction-procedure-scars-hyderabad',
  '/blog/breast-reduction-recovery-results-hyderabad': 'blog-breast-reduction-recovery-results-hyderabad',
  '/blog/breast-reduction-cost-risks-hyderabad': 'blog-breast-reduction-cost-risks-hyderabad',
  '/blog/a-remarkable-surgical-achievement-replantation-of-a-completely-severed-forearm-in-a-19-year-old': 'blog-a-remarkable-surgical-achievement-replantation-of-a-completely-severed-forearm-in-a-19-year-old',
  '/blog/diwali-burns-precautions-first-aid-tips-and-treatment-for-firecracker-burn-injuries': 'blog-diwali-burns-precautions-first-aid-tips-and-treatment-for-firecracker-burn-injuries',
  '/blog/why-early-wound-treatment-matters': 'blog-why-early-wound-treatment-matters',
  '/blog/does-every-wound-need-stitches': 'blog-does-every-wound-need-stitches',
  '/blog/blog-can-a-serious-burn-be-painless': 'blog-blog-can-a-serious-burn-be-painless',
  '/blog/can-reconstructive-surgery-restore-normal-function': 'blog-can-reconstructive-surgery-restore-normal-function',
  '/blog/do-breast-implants-have-an-expiry-date': 'blog-do-breast-implants-have-an-expiry-date',
  '/blog/can-you-breastfeed-after-breast-surgery': 'blog-can-you-breastfeed-after-breast-surgery',
  '/blog/gynecomastia-vs-chest-fat': 'blog-gynecomastia-vs-chest-fat',
  '/blog/does-medical-insurance-cover-plastic-surgery-hyderabad': 'blog-does-medical-insurance-cover-plastic-surgery-hyderabad',
  '/blog/does-hair-transplant-last-lifetime-hyderabad': 'blog-does-hair-transplant-last-lifetime-hyderabad',
  '/drvideo': 'drvideo',
  '/reviews': 'reviews',
  '/before-after': 'before-after',
  '/privacy-policy': 'privacy-policy',
};

type JsonLdObject = Record<string, unknown>;

function isJsonLdObject(value: unknown): value is JsonLdObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function absoluteImageUrl(image: string): string | undefined {
  if (!image.trim()) {
    return undefined;
  }

  const url = new URL(image, SITE_URL);
  return url.protocol === "http:" || url.protocol === "https:"
    ? url.href
    : undefined;
}

function withoutContext(value: JsonLdObject): JsonLdObject {
  const result = { ...value };
  delete result["@context"];
  return result;
}

function mapSchemaGraph(
  schema: object,
  updateNode: (node: JsonLdObject) => JsonLdObject,
): object {
  if (!isJsonLdObject(schema) || !Array.isArray(schema["@graph"])) {
    throw new Error("Expected a JSON-LD schema with an @graph array.");
  }

  return {
    ...schema,
    "@graph": schema["@graph"].map((node) =>
      isJsonLdObject(node) ? updateNode(node) : node,
    ),
  };
}

function withImageUrl(
  image: unknown,
  url: string | undefined,
): JsonLdObject | undefined {
  if (!url) {
    return undefined;
  }

  return {
    ...(isJsonLdObject(image) ? image : { "@type": "ImageObject" }),
    url,
  };
}

function updateLastBreadcrumb(
  node: JsonLdObject,
  name: string,
  url: string,
): JsonLdObject {
  const items = node.itemListElement;
  if (!Array.isArray(items) || items.length === 0) {
    return node;
  }

  const lastIndex = items.length - 1;
  return {
    ...node,
    itemListElement: items.map((item, index) =>
      index === lastIndex && isJsonLdObject(item)
        ? { ...item, name, item: url }
        : item,
    ),
  };
}

export async function loadBlogSchema(blog: Blog): Promise<object> {
  const routeSlug = getBlogRouteSlug(blog);
  const schemaFile = SCHEMA_FILES[`/blog/${routeSlug}`];
  const dynamicArticle = buildBlogJsonLd(blog);
  const imageUrl = absoluteImageUrl(blog.image);

  if (!schemaFile) {
    return {
      ...dynamicArticle,
      image: imageUrl ? [imageUrl] : undefined,
    };
  }

  const schemaModule = await import(`@/schema-json/${schemaFile}.json`);
  const schema = schemaModule.default;
  const articleUrl = dynamicArticle.mainEntityOfPage;

  return mapSchemaGraph(schema, (node) => {
    if (node["@type"] === "BlogPosting") {
      return {
        ...node,
        headline: dynamicArticle.headline,
        description: dynamicArticle.description,
        image: imageUrl ? [imageUrl] : undefined,
        datePublished: dynamicArticle.datePublished,
        dateModified: dynamicArticle.dateModified,
        wordCount: dynamicArticle.wordCount,
        mainEntityOfPage: articleUrl,
        author: dynamicArticle.author,
        publisher: dynamicArticle.publisher,
      };
    }

    if (node["@type"] === "MedicalWebPage") {
      return {
        ...node,
        name: blog.meta_title?.trim() || blog.title,
        description:
          blog.meta_description?.trim() || dynamicArticle.description,
        primaryImageOfPage: withImageUrl(node.primaryImageOfPage, imageUrl),
      };
    }

    if (node["@type"] === "BreadcrumbList") {
      return updateLastBreadcrumb(node, blog.title, String(articleUrl));
    }

    return node;
  });
}

export async function loadServiceSchema(service: Service): Promise<object> {
  const route = `/services/${service.category}/${service.slug}`;
  const schemaFile = SCHEMA_FILES[route];
  const serviceData = buildUnifiedServiceJsonLd(service);
  const serviceUrl = serviceData.url;
  const origin = new URL(serviceUrl).origin;
  const serviceEntity = withoutContext(serviceData);
  const imageUrl = absoluteImageUrl(service.image);
  const faqSchema = buildFaqJsonLd(
    (service.faq ?? []).map(({ question, answer }) => ({ question, answer })),
  );
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", url: origin },
    { name: "Services", url: `${origin}/services` },
    { name: service.name, url: serviceUrl },
  ]);
  const faqEntity = withoutContext(faqSchema);
  const breadcrumbEntity = withoutContext(breadcrumbSchema);
  const dynamicGraph: JsonLdObject = {
    "@context": "https://schema.org",
    "@graph": [
      { ...serviceEntity, description: service.summary, image: imageUrl },
      ...(service.faq?.length ? [faqEntity] : []),
      breadcrumbEntity,
    ],
  };

  if (!schemaFile) {
    return dynamicGraph;
  }

  const schemaModule = await import(`@/schema-json/${schemaFile}.json`);
  return mapSchemaGraph(schemaModule.default, (node) => {
    if (node["@type"] === "MedicalWebPage") {
      return {
        ...node,
        name: service.meta_title?.trim() || service.name,
        description: service.meta_description?.trim() || service.summary,
        primaryImageOfPage: withImageUrl(node.primaryImageOfPage, imageUrl),
      };
    }

    if (node["@type"] === "MedicalProcedure") {
      return {
        ...node,
        ...serviceEntity,
        "@type": node["@type"],
        description: service.summary,
        image: imageUrl,
      };
    }

    if (node["@type"] === "FAQPage") {
      return {
        ...node,
        mainEntity: service.faq?.length ? faqEntity.mainEntity : undefined,
      };
    }

    if (node["@type"] === "BreadcrumbList") {
      return updateLastBreadcrumb(node, service.name, serviceUrl);
    }

    return node;
  });
}
