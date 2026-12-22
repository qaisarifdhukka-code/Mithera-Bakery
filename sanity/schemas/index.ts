import { productSchema } from './product';
import { homePageSchema } from './homePage';
import { legalPageSchema } from './legalPage';
import { storyPageSchema } from './storyPage';
import { giftingPageSchema } from './giftingPage';
import { contactPageSchema } from './contactPage';
import seoFields from './seoFields';
import blogPost from './blogPost';
import redirect from './redirect';

export const schemaTypes = [
  seoFields,
  productSchema, 
  homePageSchema, 
  storyPageSchema,
  giftingPageSchema,
  contactPageSchema,
  legalPageSchema,
  blogPost,
  redirect
];
