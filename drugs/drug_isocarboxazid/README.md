<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06A&quot;,&quot;href&quot;:&quot;atc/N06A.md&quot;},{&quot;label&quot;:&quot;isocarboxazid&quot;}]"></div>

# isocarboxazid

- **generic name:** isocarboxazid
- **ATC codes:** `N06AF01`
- **DrugBank:** [DB01247](https://go.drugbank.com/drugs/DB01247) · **PubChem:** [CID 3759](https://pubchem.ncbi.nlm.nih.gov/compound/3759)
- **molar mass:** 231.2505 g/mol (C12H13N3O2) — DrugBank
- **groups:** approved

## About

Isocarboxazid is an antidepressant belonging to the monoamine oxidase inhibitor class. It is administered orally in tablet form. The medication remains available for clinical use in the United States, though it is prescribed less frequently than some alternatives.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q409595](https://www.wikidata.org/wiki/Q409595), [Wikipedia](https://en.wikipedia.org/wiki/Isocarboxazid?oldid=1383400065) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">other organism</span> | [Ahmad_2012_GUS](drugs/drug_isocarboxazid/pd_Ahmad_2012_GUS.md) | bacterial β-glucuronidase activity ← isocarboxazid · inhibition effect | — | Ahmad S et al., Potential repurposing of known drugs as…, Journal of biomolecular scr… (2012) | [10.1177/1087057112444927](https://doi.org/10.1177/1087057112444927) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">other organism</span> | [Ahmad_2012_GUS_2](drugs/drug_isocarboxazid/pd_Ahmad_2012_GUS_2.md) | endogenous GUS activity ← isocarboxazid · inhibition effect | — | Ahmad S et al., Potential repurposing of known drugs as…, Journal of biomolecular scr… (2012) | [10.1177/1087057112444927](https://doi.org/10.1177/1087057112444927) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=isocarboxazid).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | brain | `MAOA` inhibitor, `MAOB` inhibitor | DrugBank actor |
| metabolism | liver | `MAOA` inhibitor | DrugBank actor |
| metabolism | platelet | `MAOB` inhibitor | DrugBank actor |
| metabolism | small intestine | `MAOA` inhibitor | DrugBank actor |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 23:22 | 0:02 | 0/0/0 | 2/0/0 | 0/0/0 | 218/59 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 10 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `el-Kommos_1988.pdf` | el-Kommos ME, Spectrophotometric determination of iso…, Journal - Association of Of… (1988) | pd | 4 |  | [3240968](https://www.ncbi.nlm.nih.gov/pubmed/3240968) | metadata signals extractable PD data (Emax) |

<sub>queue written 2026-11-23 23:22 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmad_2012 | irrelevant | 0 | 0 | The paper describes an in-vitro enzyme assay measuring the inhibitory IC50 of isocarboxazid against beta-glucuronidase, which is a pharmacodynamic/mechanistic measure, not a pharmacokinetic disposition parameter. |
| PGx | Ahmad_2012 | not_relevant | 0 | 0 | The paper discusses isocarboxazid as a bacterial enzyme inhibitor for a different drug's side effect, not the pharmacogenomics of isocarboxazid itself. |
| popPK | Das_2026 | irrelevant | 0 | 0 | The study focuses on the metabolomics and molecular docking of D-(-)-ribofuranose, using isocarboxazid only as a reference compound for binding energy comparisons, and contains no pharmacokinetic data. |
| PD | Das_2026 | not_relevant | 0 | 0 | The paper focuses on D-(-)-ribofuranose; isocarboxazid is used only as a reference compound in molecular docking, with no PD or exposure-response data reported for it. |
| PGx | Das_2026 | not_relevant | 0 | 0 | The paper investigates a natural compound (D-(-)-ribofuranose) as an MAO inhibitor and uses isocarboxazid only as a computational reference; it does not report any pharmacogenomic effects on isocarboxazid PK or PD. |
| popPK | Larsen_2015 | irrelevant | 0 | 0 | The text is a review of clinical utility and safety, containing no quantitative pharmacokinetic parameters or models for isocarboxazid. |
| PGx | Larsen_2015 | not_relevant | 1 | 0 | The text states isocarboxazid is not metabolized by CYP2D6 but provides no quantitative data on genotype-specific changes in PK or PD parameters. |
| popPK | Popp_2022 | irrelevant | 0 | 0 | This is a Cochrane review of ivermectin for COVID-19 efficacy/safety, with no isocarboxazid PK parameters reported. |
| PD | Popp_2022 | not_relevant | 0 | 0 | The paper is a systematic review of ivermectin for COVID-19 and does not contain any pharmacodynamic or exposure-response data for isocarboxazid. |
| popPK | Preskorn_1993 | irrelevant | 0 | 0 | This is a review article focusing on SSRIs (specifically sertraline) for the elderly; isocarboxazid is only listed as an example of an MAOI and no specific pharmacokinetic parameters for isocarboxazid are reported. |
| PD | Preskorn_1993 | not_relevant | 1 | 0 | The text is a general review of antidepressants in the elderly that mentions isocarboxazid only as an example of an MAOI class, without providing any specific pharmacodynamic data, exposure-response relationships, or numeric PD parameters for the drug. |
| PGx | Preskorn_1993 | not_relevant | 1 | 0 | The paper discusses isocarboxazid only as an example of an MAOI class and focuses on PK differences for SSRIs, without reporting any gene variant effects on isocarboxazid pharmacokinetics or pharmacodynamics. |
| popPK | Safferman_1992 | irrelevant | 0 | 0 | The paper is a clinical case report of CNS toxicity associated with an MAOI switch and does not contain quantitative pharmacokinetic parameter estimates. |
| PD | Safferman_1992 | not_relevant | 0 | 0 | The paper is a qualitative case report of adverse CNS toxicity following an MAOI switch and does not provide any concentration-effect data, dose-response curves, or numeric PD parameters. |
| PGx | Safferman_1992 | not_relevant | 0 | 0 | The paper is a case report on adverse reactions to a drug switch and contains no information on gene variants or genotypes. |
| popPK | Tyacke_2018 | irrelevant | 0 | 0 | The study characterizes the PET radioligand 11C-BU99008, and isocarboxazid is only used as a non-blocking pharmacological probe; no PK parameters for isocarboxazid are reported. |
| PGx | Tyacke_2018 | not_relevant | 0 | 0 | The paper studies the pharmacology of the PET ligand 11C-BU99008 using isocarboxazid as a control, and does not investigate pharmacogenomic effects of isocarboxazid. |
| popPK | Zhao_2016 | irrelevant | 0 | 0 | This is a text-mining/NLP methods paper about DDI extraction, not a pharmacokinetic study of isocarboxazid; no PK parameters appear. |
| PD | Zhao_2016 | not_relevant | 0 | 0 | The paper describes a machine learning method for extracting drug-drug interactions from text and does not contain any pharmacodynamic data or analysis for isocarboxazid. |
| popPK | el-Kommos_1988 | irrelevant | 0 | 0 | no_text gate: only 118 chars of text extracted (&lt; 400) |
| PD | el-Kommos_1988 | not_relevant | 0 | 0 | The paper describes a spectrophotometric analytical method for quantifying isocarboxazid, not a pharmacodynamic or exposure-response study. |
| PGx | el-Kommos_1988 | not_relevant | 0 | 0 | The paper describes a spectrophotometric analytical method for determining isocarboxazid concentration and does not report any pharmacogenomic effects on PK or PD. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bisocarboxazid%5D&amp;body=Drug%3A%20isocarboxazid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_isocarboxazid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
