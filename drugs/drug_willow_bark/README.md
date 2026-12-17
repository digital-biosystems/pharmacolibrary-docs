<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Willow bark&quot;}]"></div>

# Willow bark

- **generic name:** Willow bark
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14691](https://go.drugbank.com/drugs/DB14691) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Willow">Wikipedia</a></small></p>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 07:41 | 17:09 | 0/0/0 | 0/0/0 | 0/0/0 | 652,907/44,960 | einfracz / qwen3.8-27b | 26 | 15/11 | 26/0 | 0 |

## Coverage

- **PubMed hits:** 76 matched, 66 returned
- **screened:** 23  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Schmid_2001.pdf` | Schmid B et al., Pharmacokinetics of salicin after oral…, European journal of clinica… (2001) | popPK | 8 | [10.1007/s002280100325](https://doi.org/10.1007/s002280100325) | [11599656](https://pubmed.ncbi.nlm.nih.gov/11599656) | The study reports pharmacokinetic parameters (half-life, bioavailability, AUC) for salicin/salicylic acid from willow bark in humans, but specific numeric values for clearance or volume are not explicitly listed in the provided text. |
| `Yu_2005.pdf` | Yu X et al., Phytotoxicity of cyanide to weeping wil…, Environmental science and p… (2005) | pd | 5 | [10.1065/espr2005.02.237](https://doi.org/10.1065/espr2005.02.237) | [15859117](https://www.ncbi.nlm.nih.gov/pubmed/15859117) | metadata signals extractable PD data (EC50) |
| `Clausen_2015.pdf` | Clausen LP et al., Phytotoxicity of sodium fluoride and up…, International journal of ph… (2015) | pd | 4 | [10.1080/15226514.2014.910166](https://doi.org/10.1080/15226514.2014.910166) | [25409250](https://www.ncbi.nlm.nih.gov/pubmed/25409250) | metadata signals extractable PD data (EC50) |
| `Wang_2014.pdf` | Wang T et al., [Constituents and Antioxidant Activity…, Zhong yao cai = Zhongyaocai… (2014) | pd | 4 |  | [26080509](https://www.ncbi.nlm.nih.gov/pubmed/26080509) | metadata signals extractable PD data (IC50) |
| `Zhivotovsky_2011.pdf` | Zhivotovsky OP et al., Hydroponic screening of willows (Salix…, International journal of ph… (2011) | pd | 4 | [10.1080/15226511003671361](https://doi.org/10.1080/15226511003671361) | [21598769](https://www.ncbi.nlm.nih.gov/pubmed/21598769) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 07:40 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmad_2023 | irrelevant | 0 | 0 | The paper is an in-vitro study on the anti-proliferative and antioxidant activity of plant extracts, containing no pharmacokinetic data for willow bark. |
| popPK | Aleman_2023 | irrelevant | 0 | 0 | The paper is an in-vitro phytochemical and biological activity study (antioxidant, antibacterial, AChE inhibition) of willow bark extracts, containing no pharmacokinetic data. |
| popPK | Alhaj-Suliman_2020 | irrelevant | 0 | 0 | The paper is a meta-analysis of opioids (oxycodone, oxymorphone, tramadol) for osteoarthritis and does not study willow bark or its pharmacokinetics. |
| popPK | Amel_2018 | irrelevant | 0 | 0 | The study evaluates antioxidant effects and oxidative stress markers in rabbits, not pharmacokinetic parameters (CL, V, ka, etc.) for willow bark. |
| popPK | Bakr_2019 | irrelevant | 0 | 0 | The paper is a cosmetic formulation study on herbal shampoos and does not report any pharmacokinetic parameters for willow bark. |
| popPK | Basudan_2026 | irrelevant | 0 | 0 | The study focuses on antibacterial activity and in silico ADMET predictions, not experimental pharmacokinetic parameter estimation for willow bark. |
| popPK | Berends_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of infliximab in IBD patients, not willow bark. |
| popPK | Bolatkyzy_2025 | irrelevant | 0 | 0 | The paper is a review of phytochemicals for dermatological applications and does not report pharmacokinetic parameters for willow bark. |
| popPK | Cao_2017 | irrelevant | 0 | 0 | The paper studies the physiological response of the plant *Salix integra* to copper stress, not the pharmacokinetics of willow bark in an animal or human host. |
| PGx | Carlson_2022 | not_relevant | 0 | 0 | The paper studies heterosis and gene expression in willow plants as a bioenergy crop, not the pharmacogenomics of willow bark as a drug. |
| popPK | Clausen_2015 | irrelevant | 0 | 0 | The paper studies fluoride uptake in willow trees (Salix viminalis), not the pharmacokinetics of the drug willow bark. |
| popPK | Duan_2008 | irrelevant | 0 | 0 | The paper is an ecological study on plant water sources using isotope mixing models, not a pharmacokinetic study of willow bark. |
| popPK | Fiebich_2004 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of inflammatory mediator release and does not report any pharmacokinetic parameters for willow bark. |
| popPK | Gandhi_2023 | irrelevant | 0 | 0 | The study focuses on phytochemical analysis and in vitro antioxidant/antimicrobial activities, containing no pharmacokinetic parameters. |
| popPK | Gane_2019 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for glecaprevir and pibrentasvir, not willow bark. |
| popPK | Ganpule_2017 | irrelevant | 0 | 0 | The paper describes urological surgical procedures (nephrolithotomy, biopsy, etc.) and contains no pharmacokinetic data for willow bark. |
| PGx | Gomes_2021 | not_relevant | 0 | 0 | The study evaluates drug-drug interactions and toxicity of willow bark extracts in cell lines but does not investigate the effect of human gene variants or genotypes on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Han_2020 | not_relevant | 0 | 0 | The paper studies cadmium accumulation and tolerance in willow genotypes, not the pharmacokinetics or pharmacodynamics of willow bark as a drug. |
| popPK | Hanzel_2021 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for CT-P13 (an infliximab biosimilar), not willow bark. |
| popPK | Harwoko_2020 | irrelevant | 0 | 0 | The paper reports the isolation and biological activity of fungal alkaloids, not the pharmacokinetics of willow bark. |
| popPK | Harwoko_2021 | irrelevant | 0 | 0 | The paper reports the isolation and biological activity (antimicrobial/cytotoxic) of fungal metabolites, not the pharmacokinetics of willow bark. |
| PGx | Huang_2020 | not_relevant | 0 | 0 | The paper studies plant physiology and salinity tolerance in willow species, not human pharmacogenomics or drug metabolism. |
| PGx | Hyden_2023 | not_relevant | 0 | 0 | The paper focuses on the genomic assembly and sex determination mechanisms of willow plants, not on the pharmacogenomics of willow bark as a drug. |
| popPK | Jazayeri_2014 | irrelevant | 0 | 0 | The paper is an in-vitro study on anticholinesterase activity of medicinal plants, not a pharmacokinetic study of willow bark. |
| popPK | Jovanović_2024 | irrelevant | 0 | 0 | The study focuses on Gentiana asclepiadea (willow gentian), not willow bark, and only provides in silico ADME predictions rather than quantitative PK parameters. |
| popPK | Kim_2014 | irrelevant | 0 | 0 | The paper is a phytochemical study identifying phenolic glycosides and their in vitro anti-inflammatory effects, containing no pharmacokinetic data for willow bark. |
| popPK | Kim_2015 | irrelevant | 0 | 0 | The paper reports in vitro biological activities (NO inhibition, NGF production) of salicin derivatives, not pharmacokinetic parameters. |
| popPK | Lee_2013 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on adipogenesis inhibition by salicortin derivatives, containing no pharmacokinetic parameters. |
| popPK | Mazzari_2022 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of herbal extracts on CYP3A4, P-gp, and glutathione levels, not a pharmacokinetic study reporting disposition parameters for willow bark. |
| PGx | Mazzari_2022 | not_relevant | 0 | 0 | The study investigates the in vitro effects of plant extracts on drug metabolism targets (CYP3A4, P-gp, GSH) but does not report any pharmacogenomic effects (gene variant/genotype) on the PK or PD of willow bark. |
| popPK | Mehrbod_2021 | irrelevant | 0 | 0 | The study is an in-vitro antiviral screening of plant extracts (including Salix alba/willow bark) and does not report any pharmacokinetic parameters. |
| popPK | Moussallem_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating wound healing outcomes, not a pharmacokinetic study, and contains no PK parameters for willow bark. |
| popPK | Nordin_2020 | irrelevant | 0 | 0 | The study is an in vitro cytotoxicity and molecular docking evaluation of thiourea derivatives, not a pharmacokinetic study of willow bark. |
| popPK | Ostolski_2021 | irrelevant | 0 | 0 | The paper is a chemical characterization and antioxidant activity study of willow extracts, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Ouerdani_2015 | irrelevant | 0 | 0 | The paper models the pharmacodynamics (tumor growth) of pazopanib, not the pharmacokinetics of willow bark. |
| popPK | Pasero_2010 | irrelevant | 0 | 0 | The paper is a historical review of the discovery and use of aspirin and willow bark, containing no original pharmacokinetic data or quantitative disposition parameters. |
| popPK | Pergolizzi_2024 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of ketorolac tromethamine (NTM-001), not willow bark. |
| popPK | Ramos_2019 | irrelevant | 0 | 0 | The study focuses on in vitro bioactivity and phenolic composition of Salix bark extracts, not pharmacokinetic parameters. |
| popPK | Raymond_2015 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of aspirin (acetylsalicylic acid) and its metabolite salicylate, not willow bark. |
| popPK | Rosario_2015 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for vedolizumab, not willow bark. |
| popPK | Schmid_2001 | relevant | 8 | 4 | The study reports pharmacokinetic parameters (half-life, bioavailability, AUC) for salicin/salicylic acid from willow bark in humans, but specific numeric values for clearance or volume are not explicitly listed in the provided text. |
| popPK | Smith_2022 | irrelevant | 0 | 0 | The paper is an aerobiological study on airborne pollen monitoring and contains no pharmacokinetic data for willow bark. |
| popPK | Sonboli_2010 | irrelevant | 0 | 0 | The paper reports in vitro antioxidant activity (IC50) and phenolic content of Salix aegyptiaca extracts, not pharmacokinetic parameters. |
| popPK | Taheri_2011 | irrelevant | 0 | 0 | The paper is a general review of herbs in dentistry and does not report any pharmacokinetic parameters for willow bark. |
| popPK | Tessema_2025 | irrelevant | 0 | 0 | The paper focuses on phytochemical analysis, antioxidant activity, and antimicrobial properties of Salix subserrata, containing no pharmacokinetic data or disposition parameters. |
| popPK | Trapp_2001 | irrelevant | 0 | 0 | The paper studies the sorption of environmental chemicals to willow wood, not the pharmacokinetics of willow bark as a drug. |
| popPK | Vaou_2025 | irrelevant | 0 | 0 | The paper is a general review of natural products in drug discovery and does not contain any pharmacokinetic data or parameters for willow bark. |
| popPK | Vong_2021 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for tofacitinib, not willow bark. |
| popPK | Wang_2014 | irrelevant | 0 | 0 | The paper studies lead tolerance and accumulation in willow plants (Salix integra) for phytoremediation, not the pharmacokinetics of willow bark as a drug. |
| popPK | Wang_2014_2 | irrelevant | 0 | 0 | no_text gate: only 85 chars of text extracted (&lt; 400) |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study focuses on the feeding behavior of beetles and metabolomics of willow branches, containing no pharmacokinetic data for willow bark. |
| popPK | Yu_2005 | irrelevant | 0 | 0 | The paper studies the phytotoxicity of cyanide to willow trees, not the pharmacokinetics of the drug willow bark. |
| popPK | Yu_2006 | irrelevant | 0 | 0 | The study investigates the phytotoxicity of a surfactant (LAS) on willow plants, not the pharmacokinetics of willow bark in a biological host. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The study focuses on the extraction optimization, chemical composition, and in vitro antioxidant/antibacterial activities of willow bud flavonoids, containing no pharmacokinetic data. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper is an in-vitro study on the anti-tumor and hypoglycemic activities of willow bud flavonoids, containing no pharmacokinetic data. |
| popPK | Zhivotovsky_2011 | irrelevant | 0 | 0 | The paper investigates lead tolerance and accumulation in willow plants (phytoextraction), not the pharmacokinetics of willow bark in a biological subject. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bwillow_bark%5D&amp;body=Drug%3A%20willow_bark%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_willow_bark%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
