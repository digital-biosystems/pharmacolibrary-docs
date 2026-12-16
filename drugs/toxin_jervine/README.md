<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Jervine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Jervine_Chen2019_reference&quot;,&quot;label&quot;:&quot;Chen_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_jervine/Jervine_Chen2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Jervine

- **generic name:** Jervine
- **T3DB:** [T3D4083](http://www.t3db.ca/toxins/T3D4083) · **PubChem:** [CID 10098](https://pubchem.ncbi.nlm.nih.gov/compound/10098)

## About

Jervine is a steroidal alkaloid with molecular formula C27H39NO3 which is derived from the Veratrum plant genus. Similar to cyclopamine, which also occurs in the Veratrum genus, it is a teratogen implicated in birth defects when consumed by animals during a certain period of their gestation.

- **Category:** Plant Toxin, Natural Toxin
- **Sources and uses:** Jervine is a steroidal alkaloid with molecular formula C27H39NO3 which is derived from the Veratrum plant genus.
- **Mechanism of toxicity:** Jervine's biological activity is mediated via its interaction with the 7 pass trans membrane protein smoothened. Jervine binds with and inhibits smoothened, which is an integral part of the hedgehog signaling pathways. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4083">T3DB T3D4083</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 469-59-0</small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| jervine | parent | 425.613 | C27H39NO3 | PubChem | [10098](https://pubchem.ncbi.nlm.nih.gov/compound/10098) | Chen_2019 |

## Start here

> **Chen_2019_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> Rats. [Run it in the simulator](drugs/toxin_jervine/Jervine_Chen2019_reference.md?tab=Simulation) · [record](drugs/toxin_jervine/Jervine_Chen2019_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: T1_t_half_terminal</sub><br><sub>blocking: unreported model parameter default(s): ka</sub> | [Chen_2019_reference](drugs/toxin_jervine/Jervine_Chen2019_reference.md) | ▶ model + simulator | 1-compartment, oral | 5 | Chen L et al., A New UPLC-MS/MS Method Validated for Q…, Journal of analytical metho… (2019) | [10.1155/2019/5163625](https://doi.org/10.1155/2019/5163625) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 18:57 | 17:26 | 1/0/0 | 0/0/0 | 0/0/0 | 235,401/16,418 | einfracz / qwen3.8-27b | 17 | 2/15 | 17/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 70 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chen_2019_2.pdf` | Chen J et al., Quantitative determination of six stero…, Biomedical chromatography :… (2019) | popPK | 8 | [10.1002/bmc.4377](https://doi.org/10.1002/bmc.4377) | [30187929](https://pubmed.ncbi.nlm.nih.gov/30187929) | The paper reports a pharmacokinetic study of jervine in rats, but the specific numeric kinetic parameters (e.g., half-life, clearance) are not included in the provided abstract or evidence, only analytical validation data. |
| `Crawford_1993.pdf` | Crawford L et al., Steroidal alkaloid toxicity to fish emb…, Toxicology letters (1993) | pd | 4 | [10.1016/0378-4274(93)90092-c](https://doi.org/10.1016/0378-4274(93)90092-c) | [8430437](https://www.ncbi.nlm.nih.gov/pubmed/8430437) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-07 18:56 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdellatif_2014 | irrelevant | 0 | 0 | The paper is a review of gout management in patients with chronic kidney disease and does not contain any toxicokinetic data or parameters for jervine. |
| popPK | Al_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Al_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for colchicine, not jervine. |
| popPK | Angelidis_2018 | irrelevant | 0 | 0 | The paper reviews the pharmacokinetics of colchicine, a different substance, and does not provide quantitative kinetic parameters for jervine. |
| popPK | Assadi_2013 | irrelevant | 0 | 0 | The paper discusses the management of gout in pediatric renal transplant patients and contains no data, parameters, or mention of jervine. |
| popPK | Ben-Chetrit_1994 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for colchicine, not jervine. |
| popPK | Ben-Chetrit_1998 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and clinical use of colchicine, not jervine. |
| popPK | Bestetti_2021 | irrelevant | 0 | 0 | The paper is a review of pharmacological treatments for COVID-19 and does not contain any data, parameters, or mention of jervine. |
| popPK | Bismuth_1997 | irrelevant | 0 | 0 | The paper discusses immunotoxicotherapy for venoms and specific drugs like digitalis and colchicine, with no mention of jervine or its toxicokinetic parameters. |
| popPK | Chen_2008 | irrelevant | 0 | 0 | The paper investigates the toxicokinetics of colchicine in rats, not jervine. |
| popPK | Chen_2019_2 | relevant | 8 | 2 | The paper reports a pharmacokinetic study of jervine in rats, but the specific numeric kinetic parameters (e.g., half-life, clearance) are not included in the provided abstract or evidence, only analytical validation data. |
| popPK | Crawford_1993 | irrelevant | 0 | 0 | no_text gate: only 43 chars of text extracted (&lt; 400) |
| popPK | Deng_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the colchicine-binding site agent CH-2-77, not jervine. |
| popPK | Dubost_2011 | irrelevant | 0 | 0 | The paper discusses the treatment of gout with drugs like colchicine and allopurinol, and does not mention jervine or any toxicokinetic parameters for it. |
| popPK | Eswaran_2026 | irrelevant | 2 | 0 | The paper reports in silico pharmacokinetics (likely ADME prediction) and in vitro cytotoxicity, but lacks specific experimental quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for jervine in a whole organism or standard kinetic model. |
| popPK | Fam_1998 | irrelevant | 0 | 0 | The paper discusses the management of gout and does not mention jervine or report any toxicokinetic parameters for it. |
| popPK | Gabani_2020 | irrelevant | 0 | 0 | The paper focuses on colchicine and febuxostat, with no mention of jervine. |
| popPK | Gibson_1982 | irrelevant | 0 | 0 | The paper focuses on renal function in gout patients treated with allopurinol and colchicine, and contains no data for jervine. |
| popPK | Girre_1989 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for colchicine, not jervine. |
| popPK | Giulian_1989 | irrelevant | 0 | 0 | The paper describes wound healing mechanisms in rat brain and does not contain any toxicokinetic data or parameters for jervine. |
| popPK | González_2022 | irrelevant | 0 | 0 | The paper focuses on the toxicokinetics of colchicine, not jervine. |
| popPK | Hendrikse_1999 | irrelevant | 0 | 0 | The paper is a review on multidrug resistance imaging and does not mention jervine or provide any kinetic parameters for it. |
| popPK | Higazi_2020 | irrelevant | 0 | 0 | The paper investigates the effects of alpha-defensin-1 on atherosclerosis and LDL clearance in mice, and does not contain any data regarding the toxicokinetics of jervine. |
| popPK | Jerschke_2023 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of an anticalin protein (Colchicalin) and its effect on colchicine toxicity, but does not report kinetic parameters for jervine. |
| popPK | Jiang_2025 | irrelevant | 0 | 0 | The paper reports on the antitumor properties and pharmacokinetics of selenium-containing benzamides (compound 2g) and is unrelated to jervine. |
| popPK | Kimura_1984 | irrelevant | 0 | 0 | The paper studies liposome transport using model compounds (carboxyfluorescein, FITC-dextran) and does not contain any data or mention of jervine. |
| popPK | Leung_2015 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Liantinioti_2018 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of colchicine, not jervine. |
| PGx | Liu_2019 | not_relevant | 0 | 0 |  |
| popPK | Meliani_2026 | irrelevant | 0 | 0 | The paper is a computational study on phenanthrene analogs for liver cancer and does not report any kinetic parameters for jervine. |
| popPK | Naumann_2005 | irrelevant | 0 | 0 | The paper studies P-glycoprotein and ATP release in CF cells and does not report any toxicokinetic parameters for jervine. |
| popPK | Niel_2006 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of colchicine, a different substance, and contains no data or parameters for jervine. |
| popPK | Omnell_1990 | irrelevant | 0 | 0 | The paper is a teratogenicity study reporting developmental defects and mortality, with no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for jervine. |
| popPK | Pascart_2018 | irrelevant | 0 | 0 | The paper is a review of colchicine pharmacokinetics in gout and does not report kinetic parameters for jervine. |
| popPK | Pisaniello_2021 | irrelevant | 0 | 0 | The paper is a clinical literature review on gout flare prophylaxis in patients with chronic kidney disease and does not report any toxicokinetic parameters for jervine. |
| popPK | Quintana_2023 | irrelevant | 0 | 0 | The paper discusses pharmacokinetics of gout treatments (colchicine, febuxostat, pegloticase) and does not contain any data for jervine. |
| popPK | Rao_2019 | irrelevant | 0 | 0 | The paper is a general review on the pharmacogenetics of natural products and does not report any specific quantitative toxicokinetic parameters for jervine. |
| popPK | Richette_2014 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetics for gout treatments (colchicine, allopurinol, etc.) and does not mention or provide data for jervine. |
| popPK | Ropert_2017 | irrelevant | 0 | 0 | no_text gate: only 68 chars of text extracted (&lt; 400) |
| popPK | Sabouraud_1992 | irrelevant | 0 | 0 | The paper is a review of the pharmacokinetics of colchicine, a different substance, and does not report parameters for jervine. |
| popPK | Saldías_1999 | irrelevant | 0 | 0 | The paper studies isoproterenol and lung edema clearance in rats, with no mention or data for jervine. |
| popPK | Sarkar_2025 | irrelevant | 0 | 0 | The paper investigates synthetic tubulin-binding compounds (imidazo[1,2-a]pyridine hybrids) in cell lines and contains no mention of jervine or its toxicokinetic parameters. |
| popPK | Shankar_2003 | irrelevant | 0 | 0 | The paper studies the toxicokinetics of acetaminophen, carbon tetrachloride, and bromobenzene in diabetic mice; jervine is not mentioned or studied. |
| popPK | Soy_2020 | irrelevant | 0 | 0 | The paper is a review on cytokine storm in COVID-19 and does not contain any data or mention of jervine. |
| popPK | Stamp_2005 | irrelevant | 0 | 0 | The paper discusses gout management in transplant recipients and does not mention jervine or report any toxicokinetic parameters for it. |
| popPK | Stamp_2011 | irrelevant | 0 | 0 | The paper is a review on gout management in the elderly and does not contain any data or parameters for jervine. |
| popPK | Steffan_1986 | irrelevant | 0 | 0 | The paper investigates phagocytosis in murine liver cells using latex particles and does not mention jervine or report any kinetic parameters for it. |
| popPK | Steffens_2020 | irrelevant | 0 | 0 | The paper is a review on cardiac inflammation and immune responses in myocardial injury, with no mention or kinetic data for jervine. |
| popPK | Sterry_1987 | irrelevant | 0 | 0 | The paper is a review of colchicine in dermatology and does not report any kinetic parameters for jervine. |
| popPK | Stouth_2024 | irrelevant | 0 | 0 | The paper investigates CARM1 and autophagy in muscle atrophy and does not report any toxicokinetic parameters for jervine. |
| popPK | Suliman_2022 | irrelevant | 0 | 0 | The paper investigates the anti-cancer properties of novel imidazole and oxazolone derivatives, not jervine, and contains no toxicokinetic data for jervine. |
| popPK | Tausche_2019 | irrelevant | 0 | 0 | The paper is a review on crystal arthropathies (gout and CPPD) and contains no kinetic data for jervine. |
| popPK | Terrien_1989 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for colchicine in mice, not for jervine. |
| popPK | Tomita_1999 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Tong_2016 | irrelevant | 0 | 0 | The paper is a review about colchicine, not jervine, and contains no toxicokinetic data for the target substance. |
| popPK | Tsai_2024 | irrelevant | 0 | 0 | The paper investigates the mechanism of cardiotoxicity of citrinin, not jervine, and contains no kinetic parameters for jervine. |
| popPK | Wallace_1991 | irrelevant | 0 | 0 | The paper focuses on colchicine pharmacokinetics and toxicity in humans, with no mention of jervine. |
| popPK | Wang_2022 | relevant | 8 | 2 | The paper reports the pharmacokinetic parameters (AUC, Cmax, T1/2) of jervine in rats, but the specific numeric values are contained in Tables 5 and 6 which are not provided in the evidence text. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper focuses on the design of erianin derivatives for cancer treatment and does not report any toxicokinetic parameters for jervine. |
| popPK | Wong_2024 | irrelevant | 0 | 0 | The paper discusses skeletal muscle physiology and mitophagy in mice and does not mention jervine or report any kinetic parameters for it. |
| popPK | Wright_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for colchicine, not jervine. |
| popPK | Xing_2025 | irrelevant | 0 | 0 | The paper is a review on inflammation in atherosclerosis and does not mention jervine or provide any toxicokinetic parameters for it. |
| popPK | Yan_2017 | irrelevant | 0 | 0 | The paper studies bitter taste receptors in human sinonasal tissue and does not mention jervine or provide any toxicokinetic parameters for it. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for colchicine, not jervine. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper is a network meta-analysis of COVID-19 treatments and contains no information on the toxicokinetics of jervine. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper studies podophyllotoxin derivatives for cytotoxic activity and does not involve jervine or report toxicokinetic parameters for it. |
| popPK | Zhao_2024 | irrelevant | 0 | 0 | This is a review paper that summarizes existing knowledge without reporting any original quantitative toxicokinetic parameters for jervine. |
| popPK | Zheng_2019 | relevant | 10 | 4 | The paper reports quantitative pharmacokinetic parameters for jervine in rats (bioavailability 60%, Vd, t1/2, peak concentrations), but the specific mean plasma concentration-time data and some parameter details are referenced to Table 4 and Figure 2 which are not fully provided in the text snippet, though key summary values are readable. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bjervine%5D&amp;body=Drug%3A%20jervine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_jervine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 18:56 UTC</sub>
