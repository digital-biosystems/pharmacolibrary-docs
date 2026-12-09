<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06A&quot;,&quot;href&quot;:&quot;atc/N06A.md&quot;},{&quot;label&quot;:&quot;toloxatone&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Toloxatone_Vistelle1992_reference&quot;,&quot;label&quot;:&quot;Vistelle_1992_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_toloxatone/Toloxatone_Vistelle1992_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# toloxatone

- **generic name:** toloxatone
- **ATC codes:** `N06AG03`
- **DrugBank:** [DB09245](https://go.drugbank.com/drugs/DB09245) · **PubChem:** [CID 34521](https://pubchem.ncbi.nlm.nih.gov/compound/34521)
- **molar mass:** 207.229 g/mol (C11H13NO3) — DrugBank
- **groups:** experimental

## About

Toloxatone is an antidepressant and selective reversible inhibitor of monoamine oxidase A, developed for the treatment of depression. The drug is currently considered experimental and is no longer used in clinical practice.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q3530618](https://www.wikidata.org/wiki/Q3530618), [Wikipedia](https://en.wikipedia.org/wiki/Toloxatone?oldid=1335576371) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| toloxatone | parent | 207.229 | C11H13NO3 | DrugBank | [34521](https://pubchem.ncbi.nlm.nih.gov/compound/34521) | Benedetti_1982 |

## Start here

> **Vistelle_1992_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> anaesthetized rabbits. [Run it in the simulator](drugs/drug_toloxatone/Toloxatone_Vistelle1992_reference.md?tab=Simulation) · [record](drugs/drug_toloxatone/Toloxatone_Vistelle1992_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rabbit" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rabbit</span><br><sub>blocking: cross_check_disputed</sub> | [Vistelle_1992_reference](drugs/drug_toloxatone/Toloxatone_Vistelle1992_reference.md) | ▶ model + simulator | 1-compartment, IV | 3 | Vistelle R et al., Toloxatone pharmacokinetics in the plas…, The Journal of pharmacy and… (1992) | [10.1111/j.2042-7158.1992.tb03576.x](https://doi.org/10.1111/j.2042-7158.1992.tb03576.x) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Benedetti_1982_reference](drugs/drug_toloxatone/Toloxatone_Benedetti1982_reference.md) | — | 1-compartment (no model) | 0 | Benedetti MS et al., Pharmacokinetics of toloxatone in man f…, Arzneimittel-Forschung (1982) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=toloxatone).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | brain | `MAOA` inhibitor/target, `MAOB` inhibitor | DrugBank actor |
| metabolism | liver | `MAOA` inhibitor/target | DrugBank actor |
| metabolism | platelet | `MAOB` inhibitor | DrugBank actor |
| metabolism | small intestine | `MAOA` inhibitor/target | DrugBank actor |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 05:55 | 0:03 | 1/1/0 | 0/0/0 | 0/0/0 | 3,811/170 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 20 matched, 20 returned
- **screened:** 3  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Baek_2019.pdf` | Baek SC et al., Rhamnocitrin isolated from Prunus padus…, Bioorganic chemistry (2019) | pd | 4 | [10.1016/j.bioorg.2018.10.051](https://doi.org/10.1016/j.bioorg.2018.10.051) | [30396116](https://www.ncbi.nlm.nih.gov/pubmed/30396116) | metadata signals extractable PD data (IC50) |
| `Dos_2026.pdf` | Dos Reis VEN et al., Evaluation of novel selective MAO-B inh…, Journal of pharmaceutical a… (2026) | pd | 4 | [10.1016/j.jpba.2025.117200](https://doi.org/10.1016/j.jpba.2025.117200) | [41108843](https://www.ncbi.nlm.nih.gov/pubmed/41108843) | metadata signals extractable PD data (IC50) |
| `Dupont_1987.pdf` | Dupont H et al., Inhibition of cytochrome P-450-dependen…, Biochemical pharmacology (1987) | pd | 4 | [10.1016/0006-2952(87)90050-5](https://doi.org/10.1016/0006-2952(87)90050-5) | [3496099](https://www.ncbi.nlm.nih.gov/pubmed/3496099) | metadata signals extractable PD data (IC50) |
| `Herraiz_2014.pdf` | Herraiz T et al., 5-(2-Aminopropyl)indole (5-IT): a psych…, Drug testing and analysis (2014) | pd | 4 | [10.1002/dta.1530](https://doi.org/10.1002/dta.1530) | [24115740](https://www.ncbi.nlm.nih.gov/pubmed/24115740) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-11-24 05:55 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Baek_2018 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of hispidol's enzyme inhibition, mentioning toloxatone only as a comparator without providing any pharmacokinetic parameters. |
| PD | Baek_2018 | not_relevant | 0 | 0 | The paper reports in vitro enzyme inhibition data (IC50/Ki) for hispidol and sulfuretin, with toloxatone mentioned only as a qualitative comparator; it does not report a pharmacodynamic or exposure-response relationship for toloxatone. |
| PGx | Baek_2018 | not_relevant | 0 | 0 | The paper studies hispidol as a new MAO-A inhibitor and uses toloxatone only as a comparison drug; it does not report any pharmacogenomic effect on toloxatone. |
| popPK | Baek_2018_2 | irrelevant | 0 | 0 | The paper focuses on the enzymatic inhibition properties (IC50, Ki) of chelerythrine, using toloxatone only as a comparative reference in vitro. |
| PD | Baek_2018_2 | not_relevant | 1 | 2 | The paper reports in vitro IC50 and Ki values for chelerythrine and toloxatone, but these are static enzyme inhibition constants, not a pharmacodynamic exposure-response or dose-response relationship in a biological system. |
| PGx | Baek_2018_2 | not_relevant | 0 | 0 | The paper describes the pharmacological activity of chelerythrine and compares it to toloxatone, but does not report any pharmacogenomic effects on toloxatone's PK or PD. |
| popPK | Baek_2019 | irrelevant | 0 | 0 | The paper is an in-vitro enzyme inhibition study where toloxatone is only used as a comparative reference for potency (IC50), not for pharmacokinetic parameter estimation. |
| PD | Baek_2019 | not_relevant | 1 | 2 | The paper reports a single in vitro IC50 value for toloxatone as a reference standard but does not provide a dose-response curve, PK/PD model, or exposure-response analysis. |
| PGx | Baek_2019 | not_relevant | 0 | 0 | The paper reports a direct pharmacodynamic comparison of an MAO-A inhibitor's potency against toloxatone, but does not investigate the effect of any gene variant or genotype on toloxatone's pharmacokinetic or pharmacodynamic parameters. |
| popPK | Baek_2019_2 | irrelevant | 0 | 0 | This is an in-vitro enzyme inhibition study where toloxatone is used only as a comparator reference, with no pharmacokinetic data reported for the subject drug. |
| PD | Baek_2019_2 | not_relevant | 0 | 0 | The paper reports on Rhamnocitrin, not toloxatone, and focuses on MAO-A inhibition kinetics rather than toloxatone PD. |
| PGx | Baek_2019_2 | not_relevant | 0 | 0 | The paper reports pharmacological inhibition data of MAO by plant flavonoids and compares their potency to toloxatone, but it does not investigate how gene variants or genotypes affect the PK or PD of toloxatone. |
| PGx | Benedetti_1982 | not_relevant | 0 | 0 | The paper reports standard pharmacokinetic parameters in a general population of healthy volunteers and does not investigate any specific gene variants, genotypes, or pharmacogenomic effects. |
| popPK | Bester_2022 | irrelevant | 0 | 0 | The paper reports in-vitro enzyme inhibition (IC50) for DAAO and MAO, not pharmacokinetic parameters for toloxatone. |
| PD | Bester_2022 | not_relevant | 0 | 0 | The paper reports in vitro enzyme inhibition IC50 values for coumarin derivatives and mentions toloxatone only as a reference inhibitor without providing specific numeric PD parameters or exposure-response data for it. |
| PGx | Bester_2022 | not_relevant | 0 | 0 | The paper studies coumarin derivatives as new inhibitors and mentions toloxatone only as a reference standard for comparison, without reporting any pharmacogenomic effects on toloxatone's PK or PD. |
| popPK | Dos_2026 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic enzyme assay using toloxatone only as a reference inhibitor, not a pharmacokinetic study reporting disposition parameters. |
| PD | Dos_2026 | not_relevant | 0 | 0 | The paper evaluates MAO-B inhibitors using immobilized enzymes on magnetic beads, which is an in vitro biochemical assay, not a pharmacodynamic or exposure-response study in a biological system. |
| PGx | Dos_2026 | not_relevant | 0 | 0 | The paper evaluates a new assay for MAO-B inhibitors using toloxatone as a positive control, but it does not report any pharmacogenomic effects on the PK or PD parameters of toloxatone. |
| popPK | Dupont_1987 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytochrome P-450 inhibition by toloxatone and does not report pharmacokinetic parameters for toloxatone. |
| PGx | Dupont_1987 | not_relevant | 0 | 0 | The paper reports an in vitro interaction between toloxatone and CYP450 enzymes, but it does not report any pharmacogenomic effect (gene variant/genotype) on the PK or PD parameters of toloxatone itself. |
| popPK | El-Halaby_2025 | irrelevant | 0 | 0 | The paper is an in-vitro medicinal chemistry study on MAO inhibitors where toloxatone is used only as a reference comparator for inhibitory activity (IC50), with no pharmacokinetic parameters reported. |
| PD | El-Halaby_2025 | not_relevant | 1 | 1 | The paper reports in vitro IC50 values for MAO inhibition, which are pharmacodynamic potency metrics, but does not provide an exposure-response or dose-response curve, Emax, or PK/PD modeling for toloxatone or the new compounds. |
| PGx | El-Halaby_2025 | not_relevant | 0 | 0 | The paper reports in-vitro MAO inhibition kinetics of new compounds compared to toloxatone, but contains no pharmacogenomic data linking genetic variants to toloxatone's PK/PD. |
| popPK | Herraiz_2014 | irrelevant | 0 | 0 | The paper is an in-vitro study on monoamine oxidase inhibition of a psychoactive substance, where toloxatone is used only as a comparator and no pharmacokinetic parameters are reported. |
| PGx | Herraiz_2014 | not_relevant | 0 | 0 | The paper investigates the MAO-A inhibitory potency of the novel psychoactive substance 5-IT, using toloxatone only as a standard comparator in an in-vitro assay, and does not report any pharmacogenomic effects on the PK or PD of toloxatone. |
| popPK | Kaltenbach_1999 | relevant | 8 | 2 | The study is a PK model of toloxatone in rabbits, but the text only provides effective half-lives and lacks the specific numeric values for clearance, volume, or rate constants required for full parameter extraction. |
| PGx | Kaltenbach_1999 | not_relevant | 0 | 0 | The study investigates the effect of acute ethanol administration on toloxatone pharmacokinetics in rabbits, not the influence of gene variants or genotypes. |
| popPK | Lee_2017 | irrelevant | 0 | 0 | The paper is an in-vitro enzyme inhibition study where toloxatone is used only as a reference comparator for MAO-A activity, not a pharmacokinetic subject. |
| PD | Lee_2017 | not_relevant | 0 | 0 | The paper reports in vitro IC50 and Ki values for natural compounds and mentions toloxatone only as a comparative benchmark for potency, without providing any pharmacokinetic data, exposure-response analysis, or dose-response curve for toloxatone. |
| PGx | Lee_2017 | not_relevant | 0 | 0 | The paper compares decursin and wogonin to toloxatone as MAO inhibitors but does not report any pharmacogenomic effects on toloxatone's PK or PD parameters. |
| popPK | Pawa_2026 | irrelevant | 0 | 0 | The study focuses on flavokawain A, with toloxatone used only as a reference comparator in in vitro enzyme assays, and no pharmacokinetic data for toloxatone are reported. |
| PD | Pawa_2026 | not_relevant | 0 | 0 | The paper focuses on flavokawain A and only mentions toloxatone as a reference compound for selectivity comparison, without providing any exposure-response or dose-response data for toloxatone. |
| PGx | Pawa_2026 | not_relevant | 0 | 0 | The study focuses on the in vitro MAO inhibition and molecular docking of flavokawain A, using toloxatone only as a reference compound, and does not report pharmacogenomic effects on toloxatone's PK or PD parameters. |
| popPK | Provost_1992 | irrelevant | 2 | 0 | The study focuses on pharmacodynamic interactions (blood pressure) and contains no quantitative pharmacokinetic parameters (CL, V, t1/2) for toloxatone in the provided text. |
| PGx | Provost_1992 | not_relevant | 0 | 0 | The paper investigates a pharmacokinetic/pharmacodynamic drug-drug interaction between toloxatone and tyramine, but does not report any pharmacogenomic effects based on genetic variants. |
| popPK | Schoerlin_1989 | irrelevant | 4 | 0 | The paper is a review article that summarizes pharmacokinetic characteristics (such as half-life range and protein binding) without providing original quantitative compartmental parameters or specific numeric values for clearance and volume. |
| PGx | Schoerlin_1989 | not_relevant | 0 | 0 | The paper is a pharmacokinetic review that does not report any pharmacogenomic effects (gene variants) on toloxatone parameters. |
| popPK | Vandel_1993 | irrelevant | 1 | 1 | The study focuses on the pharmacokinetics of the comparator drug amitriptyline and its metabolites, reporting only a minor, non-significant interaction ratio change for toloxatone rather than quantitative PK parameters for toloxatone itself. |
| PGx | Vandel_1993 | not_relevant | 2 | 5 | The paper examines a drug-drug interaction, noting that CYP2D6 phenotypes (poor metabolizers) did not predict the small interaction, rather than reporting a specific pharmacogenomic effect size on a PK/PD parameter of toloxatone. |
| PGx | Vistelle_1992 | not_relevant | 0 | 0 | The paper reports standard pharmacokinetics in rabbits but does not investigate any genetic variants or pharmacogenomic effects. |
| popPK | Zimmer_1990 | irrelevant | 0 | 0 | The paper focuses on pharmacodynamic comparisons of MAO inhibition and tyramine potentiation, containing no quantitative pharmacokinetic parameters (CL, V, etc.) for toloxatone. |
| PD | Zimmer_1990 | not_relevant | 3 | 2 | The paper provides qualitative comparisons and general ranges of MAO inhibition (e.g., 50-85%) and tyramine potentiation factors, but does not report specific numeric PD parameters (like EC50, Emax) or a fitted concentration-effect curve for toloxatone. |
| PGx | Zimmer_1990 | not_relevant | 0 | 0 | The paper compares pharmacodynamic effects of MAO inhibitors but does not report any pharmacogenomic effects (gene variants) on toloxatone's PK or PD parameters. |
| popPK | Zitova_2010 | irrelevant | 0 | 0 | The paper is an in-vitro enzyme activity study using toloxatone as an inhibitor probe, not a pharmacokinetic study reporting disposition parameters for toloxatone. |
| PGx | Zitova_2010 | not_relevant | 0 | 0 | The paper describes an assay method for enzyme inhibition and reports IC50 values for toloxatone on MAO, but contains no pharmacogenomic data or analysis of genetic variants affecting PK or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btoloxatone%5D&amp;body=Drug%3A%20toloxatone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_toloxatone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 05:55 UTC</sub>
