<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;P01B&quot;,&quot;href&quot;:&quot;atc/P01B.md&quot;},{&quot;label&quot;:&quot;artemether&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;pd_Lohy_2018_EFF&quot;,&quot;label&quot;:&quot;Lohy_2018 \u00b7 EFF&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_artemether/pd_Lohy_2018_EFF.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# artemether

- **generic name:** artemether
- **ATC codes:** `P01BE02`, `P01BF01`
- **DrugBank:** [DB06697](https://go.drugbank.com/drugs/DB06697) · **PubChem:** [CID 68911](https://pubchem.ncbi.nlm.nih.gov/compound/68911)
- **molar mass:** 298.3746 g/mol (C16H26O5) — DrugBank
- **groups:** approved, investigational

## About

Artemether belongs to the artemisinin class and treats malaria. It is given by muscle injection for severe malaria and is taken orally in combination with lumefantrine. It is widely used as a World Health Organization essential medicine.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q416199](https://www.wikidata.org/wiki/Q416199), [Wikipedia](https://en.wikipedia.org/wiki/Artemether?oldid=1330074248) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| artemether | parent | 298.375 | C16H26O5 | DrugBank | [68911](https://pubchem.ncbi.nlm.nih.gov/compound/68911) | Ding_2026, Ezzet_1998_PAGE, Hietala_2010, Hoglund_2015, Lohy_2018, Mosha_2014, Tarning_2012, Zaloumis_2012 |
| artesunate | metabolite | 384.425 | C19H28O8 | PubChem | [6917864](https://pubchem.ncbi.nlm.nih.gov/compound/6917864) | Zaloumis_2012 |
| desbutyl-lumefantrine | metabolite | 472.834 | C26H24Cl3NO | PubChem | [9934522](https://pubchem.ncbi.nlm.nih.gov/compound/9934522) | Hoglund_2015 |
| desbutyllumefantrine | metabolite | — (mass units only) | — | — | — | — |
| desethylamodiaquine | metabolite | — (mass units only) | — | — | — | — |
| dihydroartemisinin | metabolite | 284.352 | C15H24O5 | PubChem | [107770](https://pubchem.ncbi.nlm.nih.gov/compound/107770) | Ding_2026, Hoglund_2015, Lohy_2018, Zaloumis_2012 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, central_dihydroart</sub> | [Ding_2026_nlmixr2lib](drugs/drug_artemether/Artemether_Ding2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Ding J et al., Population pharmacokinetics of artemeth…, British journal of clinical… (2026) | [10.1002/bcp.70301](https://doi.org/10.1002/bcp.70301) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ reference](drugs/drug_artemether/Artemether_Ding2026_reference.md) | — | general linear (no model) | 25 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Ezzet_1998_PAGE_reference](drugs/drug_artemether/Artemether_Ezzet1998_reference.md) | — | parent + metabolite (no model) | 1 | Farkad Ezzet, Population Pharmacokinetics And Therape…, PAGE (1998) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_dihydroart</sub> | [Hietala_2010_nlmixr2lib](drugs/drug_artemether/Artemether_Hietala2010_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Hietala (2010) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_dihydroart, parasite_tinyrings…</sub> | [↳ nlmixr2lib_parasitemia](drugs/drug_artemether/Artemether_Hietala2010_nlmixr2lib_parasitemia.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, central_…</sub> | [Hoglund_2015_nlmixr2lib](drugs/drug_artemether/Artemether_Hoglund2015_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Hoglund RM et al., Artemether-lumefantrine co-administrati…, British journal of clinical… (2015) | [10.1111/bcp.12529](https://doi.org/10.1111/bcp.12529) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ reference](drugs/drug_artemether/Artemether_Hoglund2015_reference.md) | — | general linear (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, central_dihydroart…</sub> | [Lohy_2018_nlmixr2lib](drugs/drug_artemether/Artemether_Lohy2018_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Lohy Das J et al., Population Pharmacokinetics of Artemeth…, Antimicrobial agents and ch… (2018) | [10.1128/AAC.00518-18](https://doi.org/10.1128/AAC.00518-18) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q81 — no SI value to build from</sub> | [↳ reference](drugs/drug_artemether/Artemether_Lohy2018_reference.md) | — | parent + metabolite (no model) | 10 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_dihydroart</sub> | [Mosha_2014_nlmixr2lib](drugs/drug_artemether/Artemether_Mosha2014_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Mosha (2014) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, transit4…</sub> | [Tarning_2012_nlmixr2lib](drugs/drug_artemether/Artemether_Tarning2012_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Tarning (2012) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Cl, Vd</sub> | [Zaloumis_2012_reference](drugs/drug_artemether/Artemether_Zaloumis2012_reference.md) | held back | 2-compartment, oral | 5 | Zaloumis S et al., Assessing the utility of an anti-malari…, Malaria journal (2012) | [10.1186/1475-2875-11-303](https://doi.org/10.1186/1475-2875-11-303) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Hassan_1992_Plasmodium_falciparum_growth](drugs/drug_artemether/pd_Hassan_1992_Plasmodium_falciparum_growth.md) | Plasmodium falciparum growth ← artemether · direct sigmoid Emax (Hill) effect | — | Hassan Alin M et al., The effect of artemisinine, its derivat…, Transactions of the Royal S… (1992) | [10.1016/0035-9203(92)90220-7](https://doi.org/10.1016/0035-9203(92)90220-7) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Kay_2013_P](drugs/drug_artemether/pd_Kay_2013_P.md) | parasite number (parasitaemia) killing rate ← artemether / dihydroartemisinin (dominant form) · direct sigmoid Emax (Hill) effect | — | Kay K et al., Improving pharmacokinetic-pharmacodynam…, PLoS computational biology (2013) | [10.1371/journal.pcbi.1003151](https://doi.org/10.1371/journal.pcbi.1003151) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Zaloumis_2012_parasite_count_PCT](drugs/drug_artemether/pd_Zaloumis_2012_parasite_count_PCT.md) | Parasite count (within-host P. falciparum parasite-time profile; outputs: proportion clinically cured and parasite clearance time) ← artemether · direct sigmoid Emax (Hill) effect | — | Zaloumis S et al., Assessing the utility of an anti-malari…, Malaria journal (2012) | [10.1186/1475-2875-11-303](https://doi.org/10.1186/1475-2875-11-303) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhou_2021_residual_infectivity](drugs/drug_artemether/pd_Zhou_2021_residual_infectivity.md) | % residual infectivity (SARS-CoV-2 infection of VeroE6 cells, pretreatment assay) ← artemether · direct sigmoid Emax (Hill) effect | — | Zhou Y et al., In vitro efficacy of artemisinin-based…, Scientific reports (2021) | [10.1038/s41598-021-93361-y](https://doi.org/10.1038/s41598-021-93361-y) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhou_2021_residual_infectivity_2](drugs/drug_artemether/pd_Zhou_2021_residual_infectivity_2.md) | % residual infectivity (SARS-CoV-2 infection of VeroE6 cells, treatment assay) ← artemether · direct sigmoid Emax (Hill) effect | — | Zhou Y et al., In vitro efficacy of artemisinin-based…, Scientific reports (2021) | [10.1038/s41598-021-93361-y](https://doi.org/10.1038/s41598-021-93361-y) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhou_2021_residual_infectivity_3](drugs/drug_artemether/pd_Zhou_2021_residual_infectivity_3.md) | % residual infectivity (SARS-CoV-2 infection of Huh7.5 cells, treatment assay) ← artemether · direct sigmoid Emax (Hill) effect | — | Zhou Y et al., In vitro efficacy of artemisinin-based…, Scientific reports (2021) | [10.1038/s41598-021-93361-y](https://doi.org/10.1038/s41598-021-93361-y) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhou_2021_residual_infectivity_4](drugs/drug_artemether/pd_Zhou_2021_residual_infectivity_4.md) | % residual infectivity (SARS-CoV-2 infection of A549-hACE2 cells, treatment assay) ← artemether · direct sigmoid Emax (Hill) effect | — | Zhou Y et al., In vitro efficacy of artemisinin-based…, Scientific reports (2021) | [10.1038/s41598-021-93361-y](https://doi.org/10.1038/s41598-021-93361-y) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Lohy_2018_EFF](drugs/drug_artemether/pd_Lohy_2018_EFF.md) | Autoinduction effect (EFF) of artemether concentration on enzyme (CYP3A4) production rate, modulating ARM clearance ← artemether · direct Emax (saturable) effect | ▶ model + simulator | Lohy Das J et al., Population Pharmacokinetics of Artemeth…, Antimicrobial agents and ch… (2018) | [10.1128/AAC.00518-18](https://doi.org/10.1128/AAC.00518-18) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=artemether).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | kidney | `CYP3A5` substrate | DrugBank actor |
| metabolism | liver | `CYP2B6` inducer/substrate, `CYP2C19` inducer/substrate, `CYP2C9` substrate, `CYP3A4` inducer/substrate, `CYP3A5` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inducer/substrate, `CYP3A5` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ATP1A1 (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 09:36 | 2:52 | 10/2/0 | 8/0/0 | 0/0/0 | 12,826/38,498 | einfracz / qwen3.8-27b | 11 | 0/11 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 74 matched, 20 returned
- **screened:** 5  ·  **relevant:** 5
- **records:** 12  ·  extracted 0  ·  needs review 10  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ezzet_1998_PAGE.pdf` | Farkad Ezzet, Population Pharmacokinetics And Therape…, PAGE (1998) | popPK | 10 |  |  | The text explicitly reports quantitative PK parameters for artemether, including absorption half-life (1.9 h), terminal elimination half-life (0.84 h), and time to peak concentration (1.8 h), though specific values for clearance (CL) and volume are not numerically listed in this abstract. |

<sub>queue written 2026-12-08 09:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abla_2018_PAGE | relevant | 3 | 0 | The paper describes the development of a PBPK model for artemether, but no specific quantitative parameter values (CL, V, etc.) are provided in the evidence. |
| popPK | Akinrinade_2026 | irrelevant | 0 | 0 | The study focuses on the population pharmacokinetics of lumefantrine, not artemether, despite artemether being part of the co-administered combination. |
| PGx | Akinrinade_2026 | not_relevant | 0 | 0 | The paper focuses on lumefantrine pharmacokinetics and reports no significant effect of CYP3A5 genotype, not artemether. |
| popPK | Borrmann_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lumefantrine, not artemether, and does not report disposition parameters for the subject drug. |
| PGx | Borrmann_2010 | not_relevant | 0 | 0 | The paper investigates the effect of food consumption on lumefantrine pharmacokinetics, not the effect of gene variants on artemether. |
| popPK | Butler_2024_PAGE_2 | irrelevant | 0 | 0 | The study models drug partitioning into breast milk (M/P ratio) using physicochemical properties, but does not report pharmacokinetic disposition parameters (CL, V, ka) for artemether. |
| popPK | Costa_2021 | irrelevant | 0 | 0 | This is an in-vitro virtual screening and molecular docking study identifying a novel compound with activity similar to artemether, not a pharmacokinetic study of artemether. |
| PGx | Costa_2021 | not_relevant | 0 | 0 | The paper reports the discovery of a new antimalarial compound via virtual screening and in vitro activity, but contains no information regarding pharmacogenomics or genetic variants affecting artemether pharmacokinetics or pharmacodynamics. |
| popPK | Elsherbiny_2006_PAGE | irrelevant | 2 | 0 | The study models the pharmacokinetics of S-mephenytoin (a probe drug) to quantify CYP induction by artemether; it does not report quantitative disposition parameters (CL, V, etc.) for artemether itself. |
| PGx | Elsherbiny_2006_PAGE | not_relevant | 0 | 0 | The paper investigates how artemether affects the pharmacokinetics of a probe drug (S-mephenytoin), rather than how genetic variants affect the pharmacokinetics of artemether itself. |
| popPK | Francis_2019_PAGE | relevant | 10 | 3 | The paper describes a population PK model for artemether and its metabolite, but only specific bioavailability percentages are provided in the text, while standard quantitative parameters (CL, V, Q, ka) are not explicitly listed. |
| popPK | Francis_2020 | irrelevant | 1 | 0 | This is a population-PK meta-analysis of lumefantrine only; artemether is mentioned as the companion drug but no artemether (or DHA) disposition parameters are reported. |
| popPK | Gendrot_2020 | irrelevant | 0 | 0 | In vitro SARS-CoV-2 study of antimalarials; artemether is only mentioned as a combination partner, with no PK disposition parameters for artemether reported. |
| popPK | Hassan_1992 | irrelevant | 0 | 0 | This is an in vitro efficacy study measuring anti-malarial activity (EC50), not a pharmacokinetic study. |
| PGx | Hassan_1992 | not_relevant | 0 | 0 | The paper reports in vitro anti-malarial efficacy against parasite strains, not the effect of a human gene variant on artemether pharmacokinetics or pharmacodynamics. |
| popPK | Hoglund_2015_PAGE | relevant | 10 | 2 | This is a population PK study of artemether/dihydroartemisinin in humans, but the evidence text only contains summary percentages of exposure changes (e.g., "decrease of 72%") and lacks the specific numeric parameter values (CL, V, ka) which are typically found in tables not provided here. |
| popPK | Kawuma_2021 | irrelevant | 1 | 0 | The study models the pharmacokinetics of dolutegravir, with artemether acting only as a co-administered antimalarial agent, and no PK parameters for artemether itself are reported. |
| PGx | Kawuma_2021 | not_relevant | 0 | 0 | The study investigates the effect of artemether/lumefantrine and artesunate/amodiaquine on dolutegravir pharmacokinetics in healthy volunteers, and contains no information on the pharmacokinetics of artemether or any genetic/pharmacogenomic factors. |
| popPK | Kay_2013 | relevant | 6 | 2 | A compartmental PK/PD model of artemether (parent and DHA metabolite) is described, but the actual numeric parameter values (absorption, conversion, elimination rates, Vd) are in Table S1/Text S1, which are not included in the evidence. |
| popPK | Kloprogge_2015 | irrelevant | 1 | 0 | This is a population PK study of lumefantrine and its metabolite desbutyl-lumefantrine; artemether is only the co-administered partner drug and no artemether disposition parameters are reported. |
| popPK | Kloprogge_2018 | irrelevant | 1 | 0 | This is a population-PK study of lumefantrine (and desbutyl-lumefantrine), not artemether; artemether is only the co-administered partner drug and no artemether parameters are reported. |
| popPK | Olafuyi_2017_PAGE | relevant | 8 | 3 | This is a PBPK modeling study for artemether (part of AL) in humans that simulates PK, reporting simulated concentration statistics (mean Cmax/AUC) and DDI ratios, but does not report explicit clearance or volume parameters in the provided text. |
| PGx | Olafuyi_2017_PAGE | not_relevant | 0 | 0 | The paper reports pharmacokinetic interactions between artemether/lumefantrine and rifampicin/isoniazid, but does not investigate or report any effect of gene variants or genotypes. |
| popPK | Simeon_2024 | irrelevant | 2 | 1 | This is a lumefantrine dosing simulation study; artemether is only mentioned as part of the combination, and no numeric artemether PK parameters are present (LF model parameters live in the cited Chotsiri et al paper). |
| popPK | Sugiarto_2022 | relevant | 10 | 2 | The paper describes a population PK model for artemether in humans, but the provided evidence only lists AUC and clearance trend percentages, lacking the specific numeric values for CL, V, and ka required for extraction. |
| PGx | Sugiarto_2022 | not_relevant | 0 | 0 | The study investigates population pharmacokinetics in a specific disease state (P. knowlesi) but does not report any association with genetic variants, genotypes, or pharmacogenomic markers. |
| popPK | Sugiarto_2022_2 | relevant | 9 | 2 | The study investigates the population pharmacokinetics of artemether in humans, but the provided evidence (abstract) summarizes trends and conclusions without listing specific quantitative parameter values (e.g., CL, V, ka). |
| PGx | Sugiarto_2022_2 | not_relevant | 0 | 0 | The study investigates the impact of body mass index (BMI) on pharmacokinetics, not genetic variants or pharmacogenomic factors. |
| popPK | VanderWalt_2011_PAGE | relevant | 5 | 4 | The text reports specific numeric values for absorption parameters (mean transit time, transit compartments, IIV/IOV) and relative changes (66%, 87%) for artemether, but lacks explicit values for central clearance, volume of distribution, or the final population mean parameters for CL/V. |
| PGx | VanderWalt_2011_PAGE | not_relevant | 0 | 0 | The study investigates a drug-drug interaction (Nevirapine) and does not report on the impact of genetic variants or genotypes on pharmacokinetics. |
| popPK | Zhou_2021 | irrelevant | 1 | 1 | In vitro antiviral study; artemether PK values (Cmax) only cited from literature, no disposition parameters measured. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bartemether%5D&amp;body=Drug%3A%20artemether%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_artemether%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 09:34 UTC</sub>
