<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dinitrochlorobenzene&quot;}]"></div>

# Dinitrochlorobenzene

- **generic name:** Dinitrochlorobenzene
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11831](https://go.drugbank.com/drugs/DB11831) · **PubChem:** [CID 6](https://pubchem.ncbi.nlm.nih.gov/compound/6)
- **molar mass:** 202.552 g/mol (C6H3ClN2O4) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/2%2C4-Dinitrochlorobenzene">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Wu_2022_TRPA1_current](drugs/drug_dinitrochlorobenzene/pd_Wu_2022_TRPA1_current.md) | TRPA1 current activation ← DNCB · direct sigmoid Emax (Hill) effect | — | Wu H et al., Selective activation of TRPA1 ion chann…, The Journal of biological c… (2022) | [10.1016/j.jbc.2021.101555](https://doi.org/10.1016/j.jbc.2021.101555) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 12:37 | 9:33 | 0/0/0 | 1/0/0 | 0/0/0 | 289,559/15,268 | einfracz / qwen4.0-35b | 8 | 3/5 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 134 matched, 100 returned
- **screened:** 7  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bach_1985.pdf` | Bach MK et al., Inhibition by sulfasalazine of LTC synt…, Biochemical pharmacology (1985) | pd | 4 | [10.1016/0006-2952(85)90570-2](https://doi.org/10.1016/0006-2952(85)90570-2) | [2861822](https://www.ncbi.nlm.nih.gov/pubmed/2861822) | metadata signals extractable PD data (EC50) |
| `Çomaklı_2015.pdf` | Çomaklı V et al., Characterization and Purification of Gl…, Journal of aquatic animal h… (2015) | pd | 4 | [10.1080/08997659.2015.1032441](https://doi.org/10.1080/08997659.2015.1032441) | [26075414](https://www.ncbi.nlm.nih.gov/pubmed/26075414) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-17 12:37 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adams_1995 | irrelevant | 0 | 0 | This is an in vitro study of 1,3-dinitrobenzene (a different compound from dinitrochlorobenzene) metabolism by rat intestinal mucosa, with no pharmacokinetic disposition parameters reported. |
| popPK | Adams_1996 | irrelevant | 1 | 0 | The study is about 1,3-dinitrobenzene (DNB), not 1,3-dinitrochlorobenzene (DCNB); these are different compounds, and no quantitative PK parameter values are reported in the evidence. |
| popPK | Amoah_1984 | irrelevant | 0 | 0 | 1-fluoro-2,4-dinitrobenzene is used only as a derivatization reagent for HPLC analysis of perhexiline; dinitrochlorobenzene is not the study drug and no PK parameters are reported for it. |
| popPK | Bach_1985 | irrelevant | 0 | 0 | Dinitrochlorobenzene is used only as a substrate in an in-vitro enzyme inhibition assay; no pharmacokinetic disposition parameters are reported for it. |
| popPK | Becker_1992 | irrelevant | 0 | 0 | This is an immunological study on MHC class II expression on Langerhans cells; DNCB is merely one of several contact allergens tested, and no pharmacokinetic parameters are reported. |
| popPK | Ben_2026 | irrelevant | 0 | 0 | Dinitrochlorobenzene (1-chloro-2,4-dinitrobenzene) is used only as a substrate in in vitro enzymatic assays to measure GST activity; no PK parameters are reported for it. |
| popPK | Bronaugh_1994 | irrelevant | 0 | 0 | This is a skin sensitization dose-response study, not a pharmacokinetic study; no disposition parameters (CL, V, Q, ka, half-life) are reported for DNCB. |
| popPK | Brown_1994 | irrelevant | 1 | 0 | The paper studies 1,3-dinitrobenzene (1,3-DNB), not dinitrochlorobenzene (1-chloro-2,4-dinitrobenzene); these are different chemicals, and no quantitative PK parameter values are reported. |
| popPK | Coppi_1994 | irrelevant | 0 | 0 | Dinitrochlorobenzene is used only as a diagnostic agent (delayed hypersensitivity test) to assess immune function; no pharmacokinetic parameters for it are reported. |
| popPK | Dai_1991 | irrelevant | 0 | 0 | Dinitrochlorobenzene is used only as a contact dermatitis inducing agent in an anti-inflammatory study of Rhizoma Alismatis; no pharmacokinetic parameters are reported. |
| popPK | Dalmizrak_2012 | irrelevant | 0 | 0 | This is an in vitro enzyme inhibition study of hypericin on GST-pi using CDNB merely as a substrate; no pharmacokinetic parameters for dinitrochlorobenzene as a drug are reported. |
| popPK | Ding_2016 | irrelevant | 0 | 0 | 2,4-dinitrochlorobenzene is used only as a DTH immunological challenge agent, not as a pharmacokinetic study drug; no PK parameters are reported. |
| popPK | Dong_2026 | irrelevant | 0 | 0 | DNCB is used only as an inducing agent to create an atopic dermatitis mouse model; no pharmacokinetic parameters for DNCB are reported. |
| popPK | Edebo_1985 | irrelevant | 0 | 0 | Dinitrophenyl groups are used as ligands to modify Salmonella bacteria; no pharmacokinetic disposition parameters for dinitrochlorobenzene as a drug are reported. |
| popPK | Ekins_1995 | irrelevant | 1 | 0 | CDNB is used only as a substrate probe to compare metabolic activity between liver slices and hepatocytes; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported for CDNB itself. |
| popPK | Engstrom_1990 | irrelevant | 0 | 0 | Dinitrochlorobenzene (1-chloro-2,4-dinitrobenzene) is used only as a glutathione-depleting agent in an in vitro study of H2O2 clearance by alveolar cells; no PK parameters for dinitrochlorobenzene are reported. |
| popPK | Epps_1988 | irrelevant | 0 | 0 | This is an immunology study on IgA-mediated clearance of dinitrophenylated albumin conjugates, not a pharmacokinetic study of dinitrochlorobenzene with quantitative disposition parameters. |
| popPK | Frey_1969 | irrelevant | 0 | 0 | This is an immunology study on the immunogenicity of dinitrophenyl amino acids; dinitrochlorobenzene is mentioned only as a contact sensitizer, with no pharmacokinetic parameters reported. |
| popPK | Friedmann_2006 | irrelevant | 0 | 0 | This is an immunological study of contact sensitisation dose-response relationships, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported for DNCB. |
| popPK | Galinsky_1986 | irrelevant | 0 | 0 | 1-chloro-2,4-dinitrobenzene is mentioned only as a substrate for glutathione-S-transferase enzyme activity assay; no PK parameters for dinitrochlorobenzene are reported. |
| popPK | Galinsky_1990 | irrelevant | 0 | 0 | Dinitrochlorobenzene (1-chloro-2,4-dinitrobenzene) is only mentioned as a substrate probe for glutathione-S-transferase activity in vitro; the study focuses on acetaminophen disposition and aging effects on hepatic enzymes, with no PK parameters for dinitrochlorobenzene. |
| popPK | Gallagher_2001 | irrelevant | 0 | 0 | This is an ecotoxicology study measuring hepatic GST enzyme activity toward CDNB as a substrate in fish; it is not a pharmacokinetic study of dinitrochlorobenzene and reports no disposition parameters (CL, V, Q, ka, half-life). |
| popPK | Gaspari_2003 | irrelevant | 0 | 0 | This is a review on immunotherapy of basal cell carcinoma; dinitrochlorobenzene is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Gibbs_2002 | irrelevant | 0 | 0 | This is a systematic review of local treatments for cutaneous warts; dinitrochlorobenzene is mentioned only as a contact immunotherapy agent with no pharmacokinetic parameters reported. |
| popPK | Gibbs_2013 | irrelevant | 0 | 0 | This is an in vitro skin sensitization assay study (epidermal equivalent/IL-18 release) with no pharmacokinetic parameters for dinitrochlorobenzene or any drug. |
| popPK | Gotoh_2000 | irrelevant | 2 | 1 | The study investigates the role of cMOAT/MRP2 in intestinal secretion of a glutathione conjugate of DNCB; no quantitative PK disposition parameters (CL, V, Q, ka, half-life) are reported for DNCB or its metabolite. |
| popPK | Henderson_1994 | irrelevant | 0 | 0 | This is an in vitro mechanistic study of CDNB as an inhibitor of efflux transporters in L1210 cells, not a pharmacokinetic study reporting disposition parameters for dinitrochlorobenzene. |
| popPK | Henjakovic_2008 | irrelevant | 0 | 0 | DNCB is used only as a contact sensitizer to induce allergic airway responses; no pharmacokinetic or disposition parameters are reported. |
| popPK | Jacquoilleot_2015 | irrelevant | 1 | 0 | This is an in vitro mechanistic/toxicological study of glutathione depletion by dinitrohalobenzenes in HaCaT cells; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Jalalizadeh_2007 | irrelevant | 0 | 0 | 1-fluoro-2,4-dinitrobenzene is used only as a derivatization reagent for HPLC analysis of gabapentin; no PK parameters for dinitrochlorobenzene are reported. |
| popPK | Jeong_2024 | irrelevant | 0 | 0 | 2,4-Dinitrobenzene sulfonic acid (DNBS) is used only as a colitis-inducing agent in rats; the study investigates pharmacokinetics of steroidal alkaloids from FTB, not dinitrochlorobenzene. |
| popPK | Kramer_2025 | irrelevant | 0 | 0 | This paper is about mast cell biology and cofilin-1 knockout mice; dinitrochlorobenzene (1-fluoro-2,4-dinitrobenzene) is used only as a contact hypersensitivity inducer, not as a pharmacokinetic study drug. |
| popPK | Kwok_2012 | irrelevant | 0 | 0 | This is a Cochrane review of topical treatments for warts reporting efficacy (risk ratios), not pharmacokinetic parameters for dinitrochlorobenzene. |
| popPK | Manning_1991 | irrelevant | 0 | 0 | The study focuses on acetaminophen pharmacokinetics after BSO exposure; 1-chloro-2,4-dinitrobenzene is only mentioned as a substrate for GST enzyme activity in vitro, not as a dosed drug with PK parameters. |
| popPK | McEuen_1991 | irrelevant | 1 | 0 | The paper studies 1,3-dinitrobenzene (DNB), not dinitrochlorobenzene (DCNB); these are different chemical compounds, and no quantitative PK parameters for dinitrochlorobenzene are reported. |
| popPK | Mollison_1999 | irrelevant | 0 | 0 | Dinitrochlorobenzene is used only as a contact hypersensitivity inducer (diagnostic/probe agent) in a pig model; the study drug is ABT-281, and no PK parameters for dinitrochlorobenzene are reported. |
| popPK | Obasaju_1991 | irrelevant | 0 | 0 | The paper studies 1,3-dinitrobenzene (a different compound from dinitrochlorobenzene/1-chloro-2,4-dinitrobenzene) and reports toxicological endpoints (testicular toxicity, methemoglobinemia) without any quantitative pharmacokinetic parameters. |
| popPK | Okuda_1989 | irrelevant | 0 | 0 | This study examines phenobarbital-induced hepatic enzyme changes in rats; dinitrochlorobenzene (CDNB) is used only as a substrate for measuring glutathione-S-transferase activity, not as a dosed drug with PK parameters. |
| popPK | Oniki_2018 | irrelevant | 0 | 0 | This paper studies NAFLD risk prediction models and DsbA-L polymorphism in elderly individuals; dinitrochlorobenzene is not mentioned or studied at all. |
| popPK | Popov_2013 | irrelevant | 0 | 0 | This is an immunological study of contact hypersensitivity (ear swelling, lymph node responses, cytokines) to DNCB, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Raftogianis_1995 | irrelevant | 0 | 0 | Dinitrochlorobenzene (1-chloro-2,4-dinitrobenzene) is used only as a substrate to measure glutathione-S-transferase activity in vitro; the pharmacokinetic study is on acetaminophen, not dinitrochlorobenzene. |
| popPK | Rigalli_2012 | irrelevant | 0 | 0 | 1-chloro-2,4-dinitrobenzene is used only as a substrate for GST activity measurement in HepG2 cells; no PK parameters for dinitrochlorobenzene are reported. |
| popPK | Rios-Carlos_2025 | irrelevant | 0 | 0 | DNCB is used only as a topical sensitizing agent to induce an atopic dermatitis model in rats; no pharmacokinetic parameters for DNCB are reported. |
| popPK | Saarnilehto_2014 | irrelevant | 0 | 0 | This is an in vitro mechanistic study of DNCB as a TRPA1 receptor agonist (EC50 for channel activation), not a pharmacokinetic study reporting disposition parameters. |
| popPK | Sardella_2021 | irrelevant | 0 | 0 | The paper is about amikacin extraction from murine whole blood; 1-fluoro-2,4-dinitrobenzene is used only as a derivatization reagent, not as a study drug, and no PK parameters are reported. |
| popPK | Shen_2012 | irrelevant | 0 | 0 | This is an environmental engineering/wastewater treatment study on chemical degradation of DNCB, not a pharmacokinetic study in any organism. |
| popPK | Singh_1981 | irrelevant | 0 | 0 | DNCB is used only as a skin test diagnostic agent to assess immune status in tuberculosis patients; no pharmacokinetic parameters are reported. |
| popPK | Spriggs_2016 | irrelevant | 1 | 0 | This is an in vitro mechanistic/toxicological study of glutathione biosynthesis and Nrf2 activation in reconstructed human epidermis after DNCB exposure, with no pharmacokinetic disposition parameters reported. |
| popPK | Strøbæk_2013 | irrelevant | 0 | 0 | The paper studies NS6180, a K(Ca)3.1 channel inhibitor; dinitrochlorobenzene is not the subject drug (2,4-dinitrobenzene sulfonic acid is used only to induce colitis in rats). |
| popPK | Tarloff_1991 | irrelevant | 0 | 0 | Dinitrochlorobenzene (1-chloro-2,4-dinitrobenzene) is used only as a substrate for measuring glutathione S-transferase enzyme activity in vitro; no pharmacokinetic parameters are reported for it. |
| popPK | Tavares_2018 | irrelevant | 0 | 0 | This is a review of Juniperus plant metabolites with no mention of dinitrochlorobenzene and no pharmacokinetic parameters. |
| popPK | Tierbach_2020 | irrelevant | 1 | 0 | This is a mechanistic/toxicological study of mercapturic acid pathway biotransformation in zebrafish embryos using CDNB as a probe substrate; no quantitative PK disposition parameters (CL, V, Q, ka, half-life with volume) are reported. |
| popPK | Vandebriel_2007 | irrelevant | 0 | 0 | DNCB is used only as a sensitizing agent in an immunological local lymph node assay; no pharmacokinetic or disposition parameters are reported. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | This is an in vitro ion channel pharmacology study (TRPA1 activation by DNCB/DNFB in HEK293 cells) reporting EC50 values for channel activation, not pharmacokinetic disposition parameters such as clearance, volume of distribution, or half-life. |
| popPK | Xu_1991 | irrelevant | 0 | 0 | Dinitrochlorobenzene is used only as a contact hypersensitivity inducer in an immunology study of a polysaccharide; no pharmacokinetic parameters are reported. |
| popPK | Zafar_2025 | irrelevant | 0 | 0 | This paper is about curcumin in inflammatory diseases and does not mention dinitrochlorobenzene or report any pharmacokinetic parameters. |
| popPK | Zhang_1997 | irrelevant | 0 | 0 | Dinitrochlorobenzene is used only as an immunological challenge agent (DTH induction) in an immunotoxicology study of a herbal oil; no pharmacokinetic parameters are reported. |
| popPK | Zhang_1999 | irrelevant | 1 | 0 | 1-chloro-2,4-dinitrobenzene (CDNB) is used only as a probe substrate for GST enzyme activity in vitro; no pharmacokinetic disposition parameters for dinitrochlorobenzene as a drug are reported. |
| popPK | Zhou_2016 | irrelevant | 1 | 0 | DNCB is used only as a topical hapten to induce allergic contact dermatitis; the PK study is for 6'-acetylpaeoniflorin, not DNCB. |
| popPK | den_2018 | irrelevant | 0 | 0 | 1-chloro-2,4-dinitrobenzene (CDNB) is used only as a non-selective substrate to measure GST activity in liver homogenates; no pharmacokinetic parameters for dinitrochlorobenzene are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdinitrochlorobenzene%5D&amp;body=Drug%3A%20dinitrochlorobenzene%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dinitrochlorobenzene%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
