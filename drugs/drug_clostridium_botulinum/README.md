<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Clostridium botulinum&quot;}]"></div>

# Clostridium botulinum

- **generic name:** Clostridium botulinum
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14223](https://go.drugbank.com/drugs/DB14223) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Clostridium_botulinum">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Fouillet_2017_Ca2_transients](drugs/drug_clostridium_botulinum/pd_Fouillet_2017_Ca2_transients.md) | EFS-evoked calcium responses ← Protoxin-II · direct sigmoid Emax (Hill) effect | — | Fouillet A et al., Characterisation of Nav1.7 functional e…, Molecular pain (2017) | [10.1177/1744806917745179](https://doi.org/10.1177/1744806917745179) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 07:49 | 8:08 | 0/0/0 | 1/0/0 | 0/0/0 | 324,111/13,225 | einfracz / qwen3.8-27b | 6 | 0/6 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 98 matched, 67 returned
- **screened:** 5  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Malcolm_1994.pdf` | Malcolm KC et al., Activation of rat liver phospholipase D…, The Journal of biological c… (1994) | pd | 4 |  | [7929302](https://www.ncbi.nlm.nih.gov/pubmed/7929302) | metadata signals extractable PD data (EC50) |
| `Nozu_1999.pdf` | Nozu F et al., Involvement of RhoA and its interaction…, The American journal of phy… (1999) | pd | 4 | [10.1152/ajpgi.1999.276.4.G915](https://doi.org/10.1152/ajpgi.1999.276.4.G915) | [10198335](https://www.ncbi.nlm.nih.gov/pubmed/10198335) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 07:48 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Almudimeegh_2026 | irrelevant | 0 | 0 | The paper is a review of botulinum neurotoxin pathogenesis and countermeasures, not a pharmacokinetic study of the drug clostridium_botulinum. |
| popPK | Anellis_1972 | irrelevant | 0 | 0 | The paper studies radiation sterilization of Clostridium botulinum spores in food, not the pharmacokinetics of the drug. |
| popPK | Anellis_1977 | irrelevant | 0 | 0 | The paper describes radiation survival curves of bacterial spores, not the pharmacokinetics of a drug. |
| popPK | Ashton_1985 | irrelevant | 0 | 0 | The paper describes a radioimmunoassay for detecting botulinum toxin, not a pharmacokinetic study of the drug Clostridium botulinum. |
| popPK | Attoub_2002 | irrelevant | 0 | 0 | The paper studies the pharmacology of STI571 in colorectal cancer, and Clostridium botulinum exoenzyme C3 is only mentioned as a pharmacological inhibitor of Rho GTPases, not as the subject drug for PK analysis. |
| popPK | Brin_2014 | irrelevant | 0 | 0 | The paper is a review of botulinum toxin products focusing on manufacturing, potency assays, and clinical efficacy, and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for Clostridium botulinum or its toxins. |
| popPK | Brown_1970 | irrelevant | 0 | 0 | The paper describes the microbiological conversion of Clostridium botulinum into L-forms, not the pharmacokinetics of a drug. |
| popPK | Cobb_2002 | irrelevant | 0 | 0 | The paper is a case report of botulism in dairy cows and does not report any quantitative pharmacokinetic parameters for Clostridium botulinum. |
| popPK | Dailey_2023 | irrelevant | 0 | 0 | The paper describes a CRISPR-modified Clostridium novyi therapeutic, not the pharmacokinetics of Clostridium botulinum. |
| popPK | Danesh_2011 | irrelevant | 0 | 0 | The paper investigates the transcriptional regulation of the hSlo1 gene, and Clostridium botulinum C3 transferase is used only as a tool to inhibit Rho signaling, not as the subject drug for pharmacokinetic analysis. |
| popPK | Drobniewski_1989 | irrelevant | 0 | 0 | The paper describes the purification and in vitro cytotoxicity of a Bacillus thuringiensis toxin, not the pharmacokinetics of Clostridium botulinum. |
| popPK | EFSA_2020 | irrelevant | 0 | 0 | The paper is a risk assessment of nitrate and nitrite in feed, not a pharmacokinetic study of Clostridium botulinum. |
| popPK | Ermert_1996 | irrelevant | 0 | 0 | The paper uses Clostridium botulinum C2 toxin as a pharmacological tool to study lung barrier properties, not as a drug for which pharmacokinetic parameters are being determined. |
| popPK | Fouillet_2017 | irrelevant | 0 | 0 | The paper describes the functional expression of Nav1.7 sodium channels in rat neurons and is unrelated to the pharmacokinetics of Clostridium botulinum. |
| popPK | Frick_2007 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of botulinum toxin on neuromuscular function and receptor expression, not the pharmacokinetic disposition parameters (CL, V, etc.) of the toxin itself. |
| popPK | Gao_2010 | irrelevant | 0 | 0 | The paper describes the development of a recombinant vaccine immunogen and its protective efficacy in mice, not the pharmacokinetics of Clostridium botulinum. |
| popPK | García_1997 | irrelevant | 0 | 0 | The paper is a mechanistic cell biology study on signal transduction in rat pancreatic acini, and Clostridium botulinum C3 transferase is used only as a tool to inhibit p21rho, not as the subject drug for pharmacokinetic analysis. |
| popPK | Guptill_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetics for the therapeutic antibody mixture NTM-1632, not for Clostridium botulinum or its toxin as the subject drug. |
| popPK | James_2021 | irrelevant | 0 | 0 | The paper describes an in vitro receptor dimerization assay for botulinum neurotoxin binding and does not report pharmacokinetic parameters (CL, V, t1/2) for the drug. |
| popPK | Johnson_1994 | irrelevant | 0 | 0 | The paper studies the toxicity of Bacillus thuringiensis insecticidal proteins in insect cell lines, not the pharmacokinetics of Clostridium botulinum. |
| popPK | Kang_2021 | irrelevant | 2 | 0 | The study uses a virtual PK compartment in a K-PD model because actual PK data (CL, V, ka) for BoNT/A1 were unavailable and not measured; it reports PD parameters (tumor growth rates, Emax) rather than quantitative disposition parameters. |
| popPK | Kumar_2012 | irrelevant | 0 | 0 | The paper describes in vitro peptide inhibitors and crystal structures of botulinum neurotoxin, not the pharmacokinetics of the drug itself. |
| popPK | Malcolm_1994 | irrelevant | 0 | 0 | The paper is a mechanistic study on phospholipase D activation in rat liver membranes, and Clostridium botulinum is only mentioned as the source of a C3 exoenzyme used for ADP-ribosylation, not as a drug subject to pharmacokinetic analysis. |
| popPK | Martínez_2009 | irrelevant | 0 | 0 | The paper is a food safety study analyzing bacterial presence in shellfish, not a pharmacokinetic study of Clostridium botulinum as a drug. |
| popPK | Mayorga_1987 | irrelevant | 0 | 0 | The paper describes a toxicity assay (survival time) for botulinum toxin in mice, not a pharmacokinetic study of the drug Clostridium botulinum. |
| popPK | Morissette_2022 | irrelevant | 0 | 0 | The paper studies NaV1.7 peptide inhibitors, not the drug clostridium_botulinum. |
| popPK | Ngum_2022 | irrelevant | 0 | 0 | The paper describes voltage-gated sodium channel expression in a cell line and is unrelated to the pharmacokinetics of Clostridium botulinum. |
| popPK | Nozu_1999 | irrelevant | 0 | 0 | The paper is a mechanistic study on pancreatic acini signaling pathways where Clostridium botulinum C3 exoenzyme is used as a tool to inhibit RhoA, not as a drug subject to pharmacokinetic analysis. |
| popPK | Patel_2018 | irrelevant | 0 | 0 | The paper describes in vitro and ex vivo screening of natural compounds as antidotes to botulinum toxin, not the pharmacokinetics of Clostridium botulinum or its toxin as a drug. |
| popPK | Pellett_2016 | irrelevant | 0 | 0 | The paper describes the purification and characterization of a botulinum neurotoxin (BoNT/FA) produced by Clostridium botulinum, not the pharmacokinetics of Clostridium botulinum as a drug. |
| popPK | Pribitkin_1997 | irrelevant | 0 | 0 | The study focuses on clinical efficacy and dose-response for cosmetic wrinkle treatment, not on pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Purkiss_2001 | irrelevant | 0 | 0 | The paper describes in vitro potency and mechanism of action of Clostridium botulinum neurotoxins on cell lines, not pharmacokinetic disposition parameters. |
| popPK | Raja_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetics for NTM-1633 (a monoclonal antibody treatment), not for Clostridium botulinum or botulinum toxin as the subject drug. |
| popPK | Rajkovic_2020 | irrelevant | 0 | 0 | The paper is a review of detection methods for bacterial toxins and does not report pharmacokinetic parameters for Clostridium botulinum. |
| popPK | Rendon-Marin_2021 | irrelevant | 0 | 0 | The paper studies the cytolytic activity of peptides from B. thuringiensis in vitro and contains no pharmacokinetic data for Clostridium botulinum. |
| PGx | Roellecke_2017 | not_relevant | 0 | 0 | The paper discusses CYP4B1 metabolism of furan analogs and is unrelated to Clostridium botulinum. |
| popPK | Rogers_2016 | irrelevant | 0 | 0 | The paper characterizes sodium channels in a neuroblastoma cell line and does not involve the drug clostridium_botulinum or any pharmacokinetic parameters. |
| popPK | Seckl_1995 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on cell signaling (tyrosine phosphorylation) where Clostridium botulinum C3 exoenzyme is used as a tool to inhibit p21rho, not as the subject drug for pharmacokinetic analysis. |
| popPK | Simpson_1983 | irrelevant | 0 | 0 | The paper describes the mechanism of action and structure-activity relationships of botulinum neurotoxin, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug. |
| popPK | Simsom_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for a monoclonal antibody (1B18) used to treat botulism, not for Clostridium botulinum itself. |
| popPK | Sulaimon_2026 | irrelevant | 0 | 0 | The paper is a computational study on metalloprotease inhibitors targeting Botulinum Neurotoxin, not a pharmacokinetic study of Clostridium botulinum. |
| popPK | Tas_1998 | irrelevant | 0 | 0 | The study investigates the cellular signaling effects of sphingosine-1-phosphate, using Clostridium botulinum C3 exoenzyme only as a mechanistic tool to inhibit Rho, not as the subject drug for pharmacokinetic analysis. |
| popPK | Welch_2015 | irrelevant | 0 | 0 | The paper studies insect resistance to Bacillus thuringiensis toxins, not the pharmacokinetics of Clostridium botulinum. |
| popPK | Whitemarsh_2012 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic and detection assay for botulinum neurotoxin, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Whitemarsh_2012_2 | irrelevant | 0 | 0 | The paper describes an in vitro cell-based model for studying toxin sensitivity (EC50), not the pharmacokinetic disposition parameters (CL, V, t1/2) of the drug. |
| popPK | Wright_2017 | irrelevant | 0 | 0 | The paper studies spider venom toxins (ProTx-II) and their effects on sodium channels, not the pharmacokinetics of Clostridium botulinum. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The paper describes the isolation and structure-activity relationship of new antibiotics (glenthmycins) and mentions Clostridium botulinum only as a potential target pathogen for future testing, not as the subject drug for pharmacokinetic analysis. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The paper describes a chemical method for protein functionalization using Clostridium botulinum C3 as a proof-of-concept target, not a pharmacokinetic study of the bacterium or its toxins. |
| popPK | Yu_2008 | irrelevant | 0 | 0 | The paper is an immunological study evaluating a vaccine candidate in mice and does not report any pharmacokinetic parameters for Clostridium botulinum. |
| popPK | Zepeda-Gómez_2002 | irrelevant | 0 | 0 | The paper is a clinical review of the therapeutic efficacy of botulinum toxin in gastrointestinal disorders and does not report any pharmacokinetic parameters (CL, V, t1/2, etc.). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bclostridium_botulinum%5D&amp;body=Drug%3A%20clostridium_botulinum%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_clostridium_botulinum%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
