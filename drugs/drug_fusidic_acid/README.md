<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D06A&quot;,&quot;href&quot;:&quot;atc/D06A.md&quot;},{&quot;label&quot;:&quot;fusidic acid&quot;}]"></div>

# fusidic acid

- **generic name:** fusidic acid
- **ATC codes:** `D06AX01`, `D09AA02`, `J01XC01`, `S01AA13`
- **DrugBank:** [DB02703](https://go.drugbank.com/drugs/DB02703) · **PubChem:** [CID 3000226](https://pubchem.ncbi.nlm.nih.gov/compound/3000226)
- **molar mass:** 516.7092 g/mol (C31H48O6) — DrugBank
- **groups:** approved, investigational

## About

Fusidic acid is an antibiotic used to treat bacterial infections of the skin, eyes, and systemic sites. It is commonly applied topically to the skin or eyes, and may also be taken orally or given intravenously for systemic infections. The drug is approved for use and has seen renewed interest in medical practice.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q259930](https://www.wikidata.org/wiki/Q259930), [Wikipedia](https://en.wikipedia.org/wiki/Fusidic_acid?oldid=1370663349) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| fusidic acid (fusidic_acid) | parent | 516.709 | C31H48O6 | DrugBank | [3000226](https://pubchem.ncbi.nlm.nih.gov/compound/3000226) | Bulitta_2013, Maggs_2026, Munkholm_1994 |

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Bulitta_2013 · CL</text><circle cx="227.5" cy="30.0" r="4" fill="#ef6c00"><title>Bulitta_2013 · CL: 1.28 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Munkholm_1994 · CL</text><circle cx="295.4" cy="46.0" r="4" fill="#ef6c00"><title>Munkholm_1994 · CL: 2 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Bulitta_2013_reference](drugs/drug_fusidic_acid/FusidicAcid_Bulitta2013_reference.md) | — | 1-compartment (no model) | 2 | Bulitta JB et al., Population pharmacokinetics of fusidic…, Antimicrobial agents and ch… (2013) | [10.1128/AAC.01354-12](https://doi.org/10.1128/AAC.01354-12) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no reference value for covariates T_FIRSTDOSE</sub> | [Maggs_2026_nlmixr2lib](drugs/drug_fusidic_acid/FusidicAcid_Maggs2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Maggs (2026) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Munkholm_1994_reference](drugs/drug_fusidic_acid/FusidicAcid_Munkholm1994_reference.md) | — | 1-compartment (no model) | 3 | Munkholm P et al., Antibiotic activity in serum following…, European journal of drug me… (1994) | [10.1007/BF03188860](https://doi.org/10.1007/BF03188860) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Brosche_2010_protein_biosynthesis_activity](drugs/drug_fusidic_acid/pd_Brosche_2010_protein_biosynthesis_activity.md) | protein biosynthesis activity ← fusidic acid · inhibition effect | — | Brosche S et al., Toxicity of five protein synthesis inhi…, Aquatic toxicology (Amsterd… (2010) | [10.1016/j.aquatox.2010.06.008](https://doi.org/10.1016/j.aquatox.2010.06.008) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Phee_2019_cfu](drugs/drug_fusidic_acid/pd_Phee_2019_cfu.md) | A. baumannii cfu ← fusidic acid · direct sigmoid Emax (Hill) effect | — | Phee LM et al., Pharmacokinetic-pharmacodynamic modelli…, The Journal of antimicrobia… (2019) | [10.1093/jac/dky524](https://doi.org/10.1093/jac/dky524) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=fusidic_acid).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCC2` inhibitor, `ABCG2` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCG2` inhibitor | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor | DrugBank actor |
| distribution | testis | `ABCG2` inhibitor | DrugBank actor |
| metabolism | brain | `CYP2D6` inhibitor/substrate | DrugBank actor |
| metabolism | liver | `CYP2D6` inhibitor/substrate, `CYP3A4` inhibitor/substrate, `SLCO1B1` inhibitor, `UGT1A1` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate, `UGT1A1` substrate | DrugBank actor |
| excretion | kidney | `ABCC2` inhibitor | DrugBank actor |
| excretion | liver | `ABCB11` inhibitor, `ABCC2` inhibitor, `ABCG2` inhibitor | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 21:03 | 0:03 | 3/0/0 | 2/0/0 | 0/0/0 | 3,755/103 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 14 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 3  ·  extracted 0  ·  needs review 3  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Brosche_2010 | irrelevant | 0 | 0 | The paper is an ecotoxicology study measuring toxicity to bacterial communities (EC50s), not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2) for fusidic acid. |
| PGx | Brosche_2010 | not_relevant | 0 | 0 | The paper investigates the toxicological effects of antibiotics on bacterial communities, not pharmacogenomic effects on human pharmacokinetics or pharmacodynamics. |
| PGx | Bulitta_2013 | not_relevant | 0 | 0 | The paper describes population pharmacokinetics and autoinhibition of clearance in healthy subjects but does not investigate or report the effect of any gene variant, genotype, or pharmacogenomic phenotype on PK or PD parameters. |
| popPK | Chan_2015 | irrelevant | 1 | 0 | This is a clinical case report of antiviral efficacy for JC virus, not a pharmacokinetic study, and it lacks quantitative PK parameters (only qualitative mentions of long half-life/high Cmax). |
| PGx | Chan_2015 | not_relevant | 0 | 0 | The paper is a case report on the clinical efficacy of fusidic acid in treating JC virus nephropathy and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Knippenberg_2016 | relevant | 4 | 0 | The study reports population PK models including fusidic acid but provides no specific numeric parameter values for fusidic acid in the evidence. |
| PGx | Knippenberg_2016 | not_relevant | 0 | 0 | The paper describes a bioanalytical assay for fusidic acid but contains no pharmacogenomic data or analysis of gene variants affecting PK/PD. |
| popPK | Lemaire_2008 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of antibiotic activity against Staphylococcus aureus isolates and does not report pharmacokinetic parameters for fusidic acid. |
| PGx | Lemaire_2008 | not_relevant | 0 | 0 | The paper studies bacterial resistance and intracellular activity of antibiotics, not pharmacogenomic effects on fusidic acid PK/PD. |
| popPK | Marsot_2017 | irrelevant | 0 | 0 | The study models the pharmacokinetics of rifampicin, using fusidic acid only as a covariate/comparator to assess interaction, rather than characterizing fusidic acid's own disposition parameters. |
| PGx | Marsot_2017 | not_relevant | 0 | 0 | The study reports a drug-drug interaction affecting rifampicin pharmacokinetics, not a pharmacogenomic effect on fusidic acid parameters. |
| popPK | Marsot_2020 | irrelevant | 0 | 0 | The paper focuses on the population pharmacokinetic model of rifampicin; fusidic acid is only mentioned as a co-administered drug for PK/PD target evaluation, with no PK parameters reported for it. |
| PGx | Marsot_2020 | not_relevant | 0 | 0 | The paper evaluates rifampicin dosing in osteoarticular infections and mentions fusidic acid only as a co-medication affecting rifampicin's PK/PD targets, with no data on genetic variants affecting fusidic acid pharmacokinetics or pharmacodynamics. |
| PGx | Munkholm_1994 | not_relevant | 0 | 0 | The paper describes standard pharmacokinetics in a healthy volunteer cohort without investigating the impact of any gene variant, genotype, or phenotype on the PK parameters. |
| popPK | Phee_2015_PAGE | irrelevant | 0 | 0 | This is an abstract for a study on antimicrobial synergy and pharmacodynamics using colistin and fusidic acid, with no quantitative pharmacokinetic parameters for fusidic acid reported. |
| popPK | Phee_2019 | irrelevant | 1 | 0 | This is an in vitro antibacterial PK/PD study, and no quantitative fusidic-acid disposition parameters are reported. |
| popPK | Sherertz_1993 | irrelevant | 2 | 0 | The study is an in vivo efficacy trial in rabbits using catheter coatings, and the abstract reports half-lives for clindamycin/dicloxacillin/chlorhexidine but provides no specific quantitative PK parameters (CL, V, t1/2) for fusidic acid. |
| PGx | Sherertz_1993 | not_relevant | 0 | 0 | The paper evaluates the efficacy of antibiotic-coated catheters in rabbits and does not report any pharmacogenomic effects on PK or PD parameters for fusidic acid. |
| popPK | Tsuji_2011 | relevant | 7 | 0 | The paper is a review of PK/PD modeling for fusidic acid dosing, but no specific quantitative PK parameter values (CL, V, ka, etc.) are provided in the extracted evidence. |
| PGx | Tsuji_2011 | not_relevant | 0 | 0 | The paper focuses on PK/PD modeling for dosing regimen justification, but does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Zwiers_2011 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of sugammadex and its binding interactions; fusidic acid is only a co-administered drug used for binding affinity screening, not the subject of a PK study. |
| PGx | Zwiers_2011 | not_relevant | 0 | 0 | The paper discusses pharmacokinetic-pharmacodynamic displacement interactions involving sugammadex and fusidic acid, but does not report any pharmacogenomic effects (gene variants/genotypes) on the PK or PD of fusidic acid. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfusidic_acid%5D&amp;body=Drug%3A%20fusidic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fusidic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 22:14 UTC</sub>
