"use client";

import Banner from "@/components/banner";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import { TERMS_OF_USE } from "@/constant";

type PolicyList = string[];

type PolicySubsection = {
  heading: string;
  paragraphs?: string[];
  unorderedList?: PolicyList;
  unorderedList2?: PolicyList;
  postListParagraphs?: string[];
  postListParagraphs2?: string[];
};

type PolicySection = {
  heading: string;
  paragraphs?: string[];
  unorderedList?: PolicyList;
  unorderedList2?: PolicyList;
  postListParagraphs?: string[];
  postListParagraphs2?: string[];
  subsections?: PolicySubsection[];
};

type TermsOfUseContent = {
  heading: string;
  intro?: string[];
  contentsHeading?: string;
  contents?: string[];
  sections: PolicySection[];
};

const policyContent = TERMS_OF_USE as TermsOfUseContent;

const createMarkup = (content: string) => ({ __html: content });

const renderList = (
  items: PolicyList,
  {
    ordered = false,
    keyPrefix,
    unstyled = false,
  }: { ordered?: boolean; keyPrefix: string; unstyled?: boolean }
) => {
  // Add safety check to ensure items is a valid array
  if (!items || !Array.isArray(items) || items.length === 0) {
    return null;
  }

  const classNames = ["mt-4", "space-y-2", "text-black/80"];

  if (unstyled) {
    classNames.push("list-none", "ps-0");
  } else if (ordered) {
    classNames.push("list-decimal", "ps-5");
  } else {
    classNames.push("list-disc", "ps-5");
  }

  const listClassName = classNames.join(" ");

  if (ordered) {
    return (
      <ol className={listClassName}>
        {items.map((item, index) => (
          <li
            key={`${keyPrefix}-${index}`}
            dangerouslySetInnerHTML={createMarkup(item)}
          />
        ))}
      </ol>
    );
  }

  return (
    <ul className={listClassName}>
      {items.map((item, index) => (
        <li
          key={`${keyPrefix}-${index}`}
          dangerouslySetInnerHTML={createMarkup(item)}
        />
      ))}
    </ul>
  );
};

const TermsOfUseMain = () => {
  const { heading, intro, contentsHeading, contents, sections } = policyContent;

  return (
    <>
      <Banner pageKey="termsOfUse" />
      <section className="py-6 md:py-10 bg-white">
        <Container>
          <div className="text-black">
            <HeadingTwo className="mb-6 text-secondary">{heading}</HeadingTwo>

            {intro &&
              intro.length > 0 &&
              intro.map((paragraph, index) => (
                <p
                  key={`intro-${index}`}
                  className={`text-base text-black/80 ${
                    index === 0 ? "mt-0" : "mt-4"
                  }`}
                  dangerouslySetInnerHTML={createMarkup(paragraph)}
                />
              ))}

            {contentsHeading && contents && contents.length > 0 && (
              <>
                <h3 className="mt-10 text-xl font-semibold uppercase tracking-[2px]">
                  {contentsHeading}
                </h3>
                {renderList(contents, {
                  ordered: true,
                  keyPrefix: "content",
                  unstyled: true,
                })}
              </>
            )}
            {sections.map((section, sectionIndex) => (
              <section key={`section-${sectionIndex}`} className="mt-12">
                <h3 className="text-xl font-semibold uppercase tracking-[1px]">
                  {section.heading}
                </h3>

                {section.paragraphs?.map((paragraph, paragraphIndex) => (
                  <p
                    key={`section-${sectionIndex}-paragraph-${paragraphIndex}`}
                    className="mt-4 text-base text-black/80"
                    dangerouslySetInnerHTML={createMarkup(paragraph)}
                  />
                ))}

                {section.unorderedList &&
                  Array.isArray(section.unorderedList) &&
                  renderList(section.unorderedList, {
                    keyPrefix: `section-${sectionIndex}-unordered`,
                  })}

                {section.postListParagraphs?.map(
                  (paragraph, paragraphIndex) => (
                    <p
                      key={`section-${sectionIndex}-post-paragraph-${paragraphIndex}`}
                      className="mt-4 text-base text-black/80"
                      dangerouslySetInnerHTML={createMarkup(paragraph)}
                    />
                  )
                )}

                {section.unorderedList2 &&
                  Array.isArray(section.unorderedList2) &&
                  !(
                    section.unorderedList &&
                    JSON.stringify(section.unorderedList) ===
                      JSON.stringify(section.unorderedList2)
                  ) &&
                  renderList(section.unorderedList2, {
                    keyPrefix: `section-${sectionIndex}-unordered2`,
                  })}

                {section.postListParagraphs2?.map(
                  (paragraph, paragraphIndex) => (
                    <p
                      key={`section-${sectionIndex}-post-paragraph2-${paragraphIndex}`}
                      className="mt-4 text-base text-black/80"
                      dangerouslySetInnerHTML={createMarkup(paragraph)}
                    />
                  )
                )}

                {section.subsections?.map((subsection, subsectionIndex) => (
                  <div
                    key={`section-${sectionIndex}-subsection-${subsectionIndex}`}
                    className="mt-8"
                  >
                    <h4 className="text-lg font-semibold text-secondary">
                      {subsection.heading}
                    </h4>

                    {subsection.paragraphs?.map(
                      (subParagraph, subParagraphIndex) => (
                        <p
                          key={`section-${sectionIndex}-subsection-${subsectionIndex}-paragraph-${subParagraphIndex}`}
                          className="mt-3 text-base text-black/80"
                          dangerouslySetInnerHTML={createMarkup(subParagraph)}
                        />
                      )
                    )}

                    {subsection.unorderedList &&
                      Array.isArray(subsection.unorderedList) &&
                      renderList(subsection.unorderedList, {
                        keyPrefix: `section-${sectionIndex}-subsection-${subsectionIndex}-unordered`,
                      })}

                    {subsection.unorderedList2 &&
                      Array.isArray(subsection.unorderedList2) &&
                      !(
                        subsection.unorderedList &&
                        JSON.stringify(subsection.unorderedList) ===
                          JSON.stringify(subsection.unorderedList2)
                      ) &&
                      renderList(subsection.unorderedList2, {
                        keyPrefix: `section-${sectionIndex}-subsection-${subsectionIndex}-unordered2`,
                      })}

                    {subsection.postListParagraphs?.map(
                      (paragraph, paragraphIndex) => (
                        <p
                          key={`section-${sectionIndex}-subsection-${subsectionIndex}-post-paragraph-${paragraphIndex}`}
                          className="mt-3 text-base text-black/80"
                          dangerouslySetInnerHTML={createMarkup(paragraph)}
                        />
                      )
                    )}

                    {subsection.postListParagraphs2?.map(
                      (paragraph, paragraphIndex) => (
                        <p
                          key={`section-${sectionIndex}-subsection-${subsectionIndex}-post-paragraph2-${paragraphIndex}`}
                          className="mt-3 text-base text-black/80"
                          dangerouslySetInnerHTML={createMarkup(paragraph)}
                        />
                      )
                    )}
                  </div>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};

export default TermsOfUseMain;
