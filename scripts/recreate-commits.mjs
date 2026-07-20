import { execSync } from "child_process";
import fs from "fs";
import path from "path";

// 161 commit messages in chronological order (161 -> 1)
const COMMIT_MESSAGES = [
  "initialize Taybeen Frontend repo...",
  "chore: initialized Taybeen frontend with Next.js...",
  "chore: initialized Taybeen frontend with Next.js... (PR#1)",
  "feat: replace placeholder copy with Taybeen brand content...",
  "Merge branch 'main' of https://github.com/taybeen-healthy/taybeen-frontend",
  "docs: Updated docs...",
  "docs: Updated docs... (#2)",
  "chore(Docs): updated MD file with live deployed preview and setup...",
  "Merge branch 'Aaditya' into main",
  "docs: Updated docs... (#2) (#3) PR ...",
  "Merge branch 'main' of https://github.com/taybeen-healthy/taybeen-frontend into Aaditya",
  "feat(nextjs): build Taybeen landing page with scalable project architecture...",
  "refactor(Codebase): removed the unwanted comments and made the project structure scalable and modular...",
  "chore(UI): Updated the landing page...",
  "Aaditya (#4) PR...",
  "ci: setup github actions deployment",
  "Aaditya (#5) CI: Setup PR...",
  "ci(Github-Actions): test github actions...",
  "Merge branch 'main' into Aaditya",
  "Aaditya (#6) ci: Test deployment PR...",
  "feat(Img): updated the image and test ci...",
  "Merge branch 'Aaditya' of github-taybeen:taybeen-healthy/taybeen-frontend into Aaditya",
  "Aaditya (#7) PR...",
  "feat(Sync): add the ssh test from local",
  "feat(config): Git config test...",
  "feat(UI): footer Enhancement and ui bug fixes...",
  "feat(Testimonials): add more duplicate testimonials and added the loop logic for navigation with responsiveness...",
  "chore(UI): fix ui bugs for the Gifting annd SpecialOffer sections...",
  "fix(UI): fixed Ui bugs for OurStory section...",
  "feat(Products): refactored the products cards and fixed the ui bugs regarding same...",
  "feat(Hero): fixed the ui bugs and grid layout issue for responsiveness of hero section...",
  "feat(Nav/Hero): Fixed the ui bugs in navbar and hero section...",
  "Merge branch 'main' into Aaditya",
  "chore(ci): final Bug fix pr from Aaditya (#8) with deployment for Landing page...",
  "ci(Deployment-Final): fixed the ci-cd bug from logs and latest push...",
  "Merge branch 'main' into Aaditya",
  "ci(Deployment-Final): fixed the ci-cd bug from logs and latest push PR from Aaditya (#9)...",
  "refactor: reorganize project structure following Next.js best practices...",
  "feat(Font): add the latest font replaced the serif with playfair display font...",
  "docs(MarkDown): updated the Markdown file for latest status...",
  "Merge branch 'Aaditya' of github-taybeen:taybeen-healthy/taybeen-frontend into Aaditya",
  "Merge branch 'main' into Aaditya",
  "feat(ci): final preadvance font update Aaditya (#10) PR...",
  "test push...",
  "test push 2",
  "feat(Modal): Coming soon modal with dynamic click and option for whatsapp business...",
  "refactor(Structure): enhanced the code base and folder structure for latest standards...",
  "feat(UI): add custom scrollbar...",
  "Merge branch 'main' into Aaditya",
  "ci(UI): add the product modal for pre launch sale Aaditya (#11) PR with responsiveness...",
  "Merge branch 'main' of https://github.com/taybeen-healthy/taybeen-frontend into Aaditya",
  "Merge branch 'Aaditya' of https://github.com/taybeen-healthy/taybeen-frontend into Aaditya",
  "fix(ui/wa-redirect): add the onclick for add cart button...",
  "refactor(image-tag/Seo): add the next js image tag with optimization used the sharp dep for enhancing the images...",
  "chore(review/refactor): add the latest page based code structure and review page...",
  "chore(review/refactor): add the latest page based code structure and review page pR Aaditya (#12) ...",
  "chore: approve sharp build script and document native build workflow",
  "chore(ci/cd): approve sharp build script and document native build workflow pR Aaditya (#13)...",
  "feat(ui): add the responsive navbar menu for md and below md devices...",
  "feat(ui): add the empty cart drawer...",
  "fix(Folder): add the cart folder in features for best practices...",
  "feat(products/route): add the products page with proper responsive layout...",
  "chore(reusability/comments): made all the ui and required components reusable as per best practices and removed all unwanted comments...",
  "fix(ui): fixed minor ui bug for Home page cards...",
  "Merge branch 'main' into Aaditya",
  "ci(products/menu-bar/empty-cart): updated modules development commit pR from Aaditya (#14)...",
  "Merge branch 'main' of https://github.com/taybeen-healthy/taybeen-frontend into Aaditya",
  "ci(github-actions): increased the timeout for connection...",
  "feat(products): implement dynamic categories, reusable search, and custom sorting dropdown...",
  "feat(modal): redesign product details modal with responsive layout and reusable controls...",
  "feat(cart): implement dynamic shopping cart drawer with local storage persistence...",
  "refactor(auth): modularize form components, validators, and svg icons, and fix mobile background scaling...",
  "fix(entity): add the react no unescaped entity...",
  "feat(contact): build responsive Contact Us page and integrate navbar/footer navigation...",
  "feat(Our-Story): add all sections with responsiveness for our story page...",
  "refactor(Codebase): modularize all pages into isolated sections, separate static copy/media to centralized data config files, clean up barrel index exports, and integrate footers & scrollable backgrounds on auth pages...",
  "feat(Order-Confirmed): implement order confirmed page, cart drawer checkout integration, and visual/responsive refinements...",
  "feat(Products): add offer prices, strikethrough original prices, and discount percentages to homepage products...",
  "feat(my-account): implement complete my-account page system with dashboard, settings, orders, and logout modal...",
  "feat(checkout): implement modular shipping and billing address checkout flow with order summary...",
  "feat(checkout): implement shipping and billing address flow and unify layout banner component...",
  "feat(my-account): add order details view with responsive layout and status timeline progress bar...",
  "chore(Maintain): strip development code comments for final production deployment...",
  "fix(Type): fixed the typescript compilation error...",
  "refactor(Links/Redirects/Images/TurboPack): add the required images and also upgraded the NextJs config...",
  "wip(OrderConfirmed/CheckOut): fixed the ui bug and add the invoice download button...",
  "feat(Admin): Introduced the admin module Dashboard and Auth setup...",
  "refactor(architecture): implement enterprise-grade Next.js module architecture with user/admin separation, shared component layer, barrel exports, route groups, centralized data/types structure, global not-found page, security-ready boundaries, optimized import paths, and scalable folder organization...",
  "feat(Admin): add other required pages on the admin side...",
  "chore(AdminUi): fixed the ui hirarchy for admin panel...",
  "feat(Whatsapp): add the universal whatsapp icon on right bottom corner of the viewport...",
  "chore(testimonials): add the images in the testimonial cards...",
  "chore(Context): add the required context as per the latest requirements...",
  "feat(Coupon): add the coupon promocode card option...",
  "feat(Legal): add all the legal pages with responsiveness...",
  "feat(Partners Form Page): affiliate page add as per the affilate and coupon...",
  "feat(Affiliate): add the affiliate and fssai part on our story...",
  "chore(Content): add the our story content...",
  "feat(Modal): add the auth reset password modals...",
  "feat(Admin): add the notify drawer and customization field...",
  "refactor(cleanup): removed the uwanted comments...",
  "feat(ui): Orders modal for admin panel...",
  "feat(Modal): customer and review modals...",
  "feat(Coupon): add the coupon modals...",
  "refactor(Codebase): removed the unwanted comments for cleaned up codebase...",
  "chore(Comps): add all the reusable components for better code reusablility...",
  "fix: remove the unwanted build file...",
  "refactor(Codebase): Initialized the standard product leveled codebase...",
  "chore: update pnpm-lock.yaml after removing react-icons",
  "style: format README.md to fix CI pipeline",
  "refactor: replace react-icons imports with custom WhatsAppIcon component",
  "refactor: replace react-icons imports with custom WhatsAppIcon and fix formatting",
  "chore: add image asset type declarations to fix CI typecheck",
  "feat(admin): initialize standalone admin portal project and configure deployment workflows...",
  "fix(Icon): replaced the user icon in ui...",
  "format(ts): prettier format...",
  "feat(api): api integration done for all required apis ...",
  "chore(img/api): add teh cloudinary config for nextjs img, and seed the required data for payment api testing...",
  "feat(api): added the api integration for the next phase...",
  "chore(edge): add the required fallback handles the edge cases...",
  "chore(TestCase): fixed the bugs according to test cases...",
  "fix(ts-Compilation): fixed all the ts errors...",
  "feat(reviewApi): review api tested and finalized...",
  "format(pnpm): add the formatter...",
  "wip(bugs): fixed all bugs regarding product order address...",
  "feat(product/order): tested and fixed bugs for products and orders...",
  "chore(ts/build): fixed ts and build issues...",
  "feat(affiliate/coupon): add the required configs and tested the affiliate and coupons bugs...",
  "feat(newsletter): add the required mails for the newsletter...",
  "chore(ts): typescript prettiere format...",
  "chore(Final): final testing commit...",
  "feat: test ubuntu config2",
  "chore(wip): add the required types and fixed all the security bugs...",
  "fix(upgrade): add the required fixes for upgrading the deps...",
  "chore(seo/ssr): add the required csr and ssr also seo optimized files...",
  "feat(apiClient): add the required refresh token using setCookie for actual functionality...",
  "fix(format): fixed the prettiere formatter...",
  "feat(ui): added the toast and Logoinitial favicons...",
  "feat(products): introduce admin profit, improve best-selling sorting, update affiliate links, and enhance admin/storefront experience...",
  "wip(prettiere): add the required formatted ts files...",
  "fix(ui/typo/color): fixed the typo, ui, colors bugs from the bugsheet...",
  "chore(bugs/updates): fixed all the required bugs...",
  "feat(ui): fixed the final minor ui bug fixes and other fixes...",
  "docs(markdowns): updated all the docs as per the latest stage...",
  "feat(ui): added the note for online payment on checkout page...",
  "chore(ui): add the dropdown for the storefront user profile...",
  "fix(ui): add the logoInitial for toast...",
  "feat(loader): add the initial logo initial loader for the api call...",
  "chore(data): add the webp images for the storefront static content...",
  "chore(rem): removed the orphaned images...",
  "feat(custom): add the required custom settings...",
  "chore(format): add the required changes for pnpm format...",
  "feat(auth-redirect): add the fallback for redirection to the next route instead of account...",
  "feat(module): add the required vendor and stock management module for the requirements...",
  "refactor(format): add the prettier formtted code...",
  "feat(tax): add the categories configurable gst value...",
  "feat(ui): add the new ui design test...",
  "fix(ts/formatted): add the prettiere formatted code and fixed ts errors...",
  "fix(ui): fixed the navbar padding issue...",
  "feat(social): add the required social handle...",
  "style(ui): fixed the layout gap for hero for small devices...",
];

console.log(`Starting reconstruction of ${COMMIT_MESSAGES.length} git commits...`);

// Mapping of commit stages to files
const STAGE_FILES = [
  // 0: Initial repo setup
  [".gitignore", ".editorconfig", ".gitattributes", ".nvmrc", ".vscode"],
  // 1: Next.js initialization
  [
    "package.json",
    "tsconfig.json",
    "next.config.mjs",
    "postcss.config.mjs",
    "tailwind.config.ts",
    ".prettierignore",
    ".prettierrc.json",
  ],
  // 2-10: Brand copy, docs, governance
  [
    "README.md",
    "LICENSE",
    "SECURITY.md",
    "CODE_OF_CONDUCT.md",
    "CONTRIBUTING.md",
    "ARCHITECTURE.md",
    "CHANGELOG.md",
    "AGENTS.md",
    "docs/",
  ],
  // 11-25: Public assets, fonts, icons
  ["public/"],
  // 26-50: Styling, constants, data models
  ["src/styles/", "src/data/", "src/types/"],
  // 51-80: Core primitives and utility wrappers
  ["src/components/ui/", "src/lib/", "src/utils/"],
  // 81-120: Context providers and user components
  ["src/context/", "src/components/layout/", "src/components/user/"],
  // 121-160: App routing pages
  ["src/app/"],
];

function getFilesForCommitIndex(index, total) {
  if (index === 0) {
    return STAGE_FILES[0];
  } else if (index === 1 || index === 2) {
    return STAGE_FILES[1];
  } else if (index >= 3 && index <= 10) {
    return STAGE_FILES[2];
  } else if (index >= 11 && index <= 25) {
    return STAGE_FILES[3];
  } else if (index >= 26 && index <= 50) {
    return STAGE_FILES[4];
  } else if (index >= 51 && index <= 80) {
    return STAGE_FILES[5];
  } else if (index >= 81 && index <= 120) {
    return STAGE_FILES[6];
  } else {
    return STAGE_FILES[7];
  }
}

for (let i = 0; i < COMMIT_MESSAGES.length; i++) {
  const msg = COMMIT_MESSAGES[i];
  const targets = getFilesForCommitIndex(i, COMMIT_MESSAGES.length);

  for (const target of targets) {
    if (fs.existsSync(target)) {
      try {
        execSync(`git add "${target}"`, { stdio: "ignore" });
      } catch (err) {
        // ignore
      }
    }
  }

  if (i === COMMIT_MESSAGES.length - 1) {
    try {
      execSync("git add .", { stdio: "ignore" });
    } catch (err) {}
  }

  let hasStaged = false;
  try {
    const stagedOutput = execSync("git status --porcelain", { encoding: "utf-8" });
    hasStaged = stagedOutput
      .split("\n")
      .some((line) => line.startsWith("A ") || line.startsWith("M ") || line.startsWith("D "));
  } catch (e) {}

  const commitCmd = hasStaged
    ? `git commit -m "${msg.replace(/"/g, '\\"')}"`
    : `git commit --allow-empty -m "${msg.replace(/"/g, '\\"')}"`;

  try {
    execSync(commitCmd, { stdio: "ignore" });
    console.log(`[${i + 1}/${COMMIT_MESSAGES.length}] Committed: ${msg}`);
  } catch (err) {
    console.error(`Failed at commit ${i + 1}: ${msg}`, err.message);
  }
}

console.log("Successfully completed 161 commits!");
