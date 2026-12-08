<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;sofosbuvir&quot;}]"></div>

# sofosbuvir

- **generic name:** sofosbuvir
- **ATC codes:** `J05AP08`, `J05AP51`, `J05AP55`, `J05AX15`
- **DrugBank:** [DB08934](https://go.drugbank.com/drugs/DB08934) · **PubChem:** [CID 45375808](https://pubchem.ncbi.nlm.nih.gov/compound/45375808)
- **molar mass:** 529.458 g/mol (C22H29FN3O9P) — DrugBank
- **groups:** approved, investigational

## About

Sofosbuvir is a direct-acting antiviral nucleoside analogue used to treat hepatitis C. It is taken orally in tablet form. The drug is widely used and authorized in the European Union for chronic hepatitis C.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2502747](https://www.wikidata.org/wiki/Q2502747), [Wikipedia](https://en.wikipedia.org/wiki/Sofosbuvir?oldid=1386074819) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| sofosbuvir | parent | 529.458 | C22H29FN3O9P | DrugBank | [45375808](https://pubchem.ncbi.nlm.nih.gov/compound/45375808) | Meng_2018_PAGE |
| GS-331007 | metabolite | — (mass units only) | — | — | — | — |
| GS-566500 | metabolite | — (mass units only) | — | — | — | — |
| sofosbuvir triphosphate | metabolite | 500.158 | C10H16FN2O14P3 | PubChem | [23725128](https://pubchem.ncbi.nlm.nih.gov/compound/23725128) | Rower_2015_2 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints pa…</sub><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Meng_2018_PAGE_reference](drugs/drug_sofosbuvir/Sofosbuvir_Meng2018_reference.md) | — | general linear (no model) | 4 | Amy Meng et al., Joint population pharmacokinetic modell…, PAGE (2018) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Rower_2015_2_reference](drugs/drug_sofosbuvir/Sofosbuvir_Rower2015v2_reference.md) | — | 1-compartment (no model) | 1 | Rower JE et al., Validation and Application of a Liquid…, Antimicrobial agents and ch… (2015) | [10.1128/aac.01693-15](https://doi.org/10.1128/aac.01693-15) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Jin_2015_PAGE_reference](drugs/drug_sofosbuvir/Sofosbuvir_Jin2015_reference.md) | — | general linear (no model) | 0 | Feng Jin et al., Population Pharmacokinetic Modeling of…, PAGE (2015) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Bon_2016_PAGE_2_V](drugs/drug_sofosbuvir/pd_Bon_2016_PAGE_2_V.md) | virus ← sofosbuvir · indirect response — drug inhibits the production of virus | — | Dimitra Bon et al., PK-PD-VK modeling for hepatitis C treat…, PAGE (2016) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">in vitro</span> | [Dragoni_2020_IA](drugs/drug_sofosbuvir/pd_Dragoni_2020_IA.md) | Immunodetection Assay ← sofosbuvir · inhibition effect | — | Dragoni F et al., Evaluation of sofosbuvir activity and r…, Antiviral research (2020) | [10.1016/j.antiviral.2020.104708](https://doi.org/10.1016/j.antiviral.2020.104708) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">in vitro</span> | [Dragoni_2020_PA](drugs/drug_sofosbuvir/pd_Dragoni_2020_PA.md) | plaque assay ← sofosbuvir · inhibition effect | — | Dragoni F et al., Evaluation of sofosbuvir activity and r…, Antiviral research (2020) | [10.1016/j.antiviral.2020.104708](https://doi.org/10.1016/j.antiviral.2020.104708) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">in vitro</span> | [Dragoni_2020_RdRp](drugs/drug_sofosbuvir/pd_Dragoni_2020_RdRp.md) | purified WNV RdRp ← sofosbuvir · inhibition effect | — | Dragoni F et al., Evaluation of sofosbuvir activity and r…, Antiviral research (2020) | [10.1016/j.antiviral.2020.104708](https://doi.org/10.1016/j.antiviral.2020.104708) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Franco_2021_AUCviral_burden](drugs/drug_sofosbuvir/pd_Franco_2021_AUCviral_burden.md) | Viral burden AUC (DENV2, HUH-7 cells) ← sofosbuvir · direct sigmoid Emax (Hill) effect | — | Franco EJ et al., Antiviral Evaluation of UV-4B and Inter…, Viruses (2021) | [10.3390/v13050771](https://doi.org/10.3390/v13050771) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Hoeben_2016_PAGE_HCV_RNA](drugs/drug_sofosbuvir/pd_Hoeben_2016_PAGE_HCV_RNA.md) | HCV RNA ← sofosbuvir · disease-progression model | — | E. Hoeben et al., Viral Kinetic Modeling of HCV RNA Decli…, PAGE (2016) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Nguyen_2016_PAGE_HCV_RNA](drugs/drug_sofosbuvir/pd_Nguyen_2016_PAGE_HCV_RNA.md) | viral load ← sofosbuvir · disease-progression model | — | Thi Huyen Tram Nguyen et al., The paradox of highly effective sofosbu…, PAGE (2016) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Xu_2017_CPE_protection](drugs/drug_sofosbuvir/pd_Xu_2017_CPE_protection.md) | Cytopathic effect protection (DENV infectivity in Huh7 cells) ← Sofosbuvir (SOF) · direct Emax (saturable) effect | — | Xu HT et al., Evaluation of Sofosbuvir (β-D-2'-deoxy-…, Scientific reports (2017) | [10.1038/s41598-017-06612-2](https://doi.org/10.1038/s41598-017-06612-2) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Xu_2017_DENV_RNA](drugs/drug_sofosbuvir/pd_Xu_2017_DENV_RNA.md) | DENV viral RNA production (qRT-PCR) ← Sofosbuvir (SOF) · direct Emax (saturable) effect | — | Xu HT et al., Evaluation of Sofosbuvir (β-D-2'-deoxy-…, Scientific reports (2017) | [10.1038/s41598-017-06612-2](https://doi.org/10.1038/s41598-017-06612-2) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Xu_2017_VYR](drugs/drug_sofosbuvir/pd_Xu_2017_VYR.md) | Virus yield reduction (TCID50 in Huh7 cells) ← Sofosbuvir (SOF) · direct Emax (saturable) effect | — | Xu HT et al., Evaluation of Sofosbuvir (β-D-2'-deoxy-…, Scientific reports (2017) | [10.1038/s41598-017-06612-2](https://doi.org/10.1038/s41598-017-06612-2) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [de_2019_YFV_titer](drugs/drug_sofosbuvir/pd_de_2019_YFV_titer.md) | YFV replication (viral titer yield-reduction, vaccine strain) ← sofosbuvir · direct sigmoid Emax (Hill) effect | — | de Freitas CS et al., Yellow fever virus is susceptible to so…, PLoS neglected tropical dis… (2019) | [10.1371/journal.pntd.0007072](https://doi.org/10.1371/journal.pntd.0007072) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [de_2019_YFV_titer_2](drugs/drug_sofosbuvir/pd_de_2019_YFV_titer_2.md) | YFV replication (viral titer yield-reduction, wild-type strain) ← sofosbuvir · direct sigmoid Emax (Hill) effect | — | de Freitas CS et al., Yellow fever virus is susceptible to so…, PLoS neglected tropical dis… (2019) | [10.1371/journal.pntd.0007072](https://doi.org/10.1371/journal.pntd.0007072) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=sofosbuvir).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: CES1A1a (substrate), CMPK1 (substrate), CTSA (substrate), Genome polyprotein (modulator), HINT1 (substrate), NME1 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 01:15 | 0:03 | 2/1/0 | 12/0/0 | 0/0/0 | 2,768/30 | einfracz / qwen3.8-27b | 45 | 8/37 | 44/1 | 0 |

## Coverage

- **PubMed hits:** 1167 matched, 164 returned
- **screened:** 5  ·  **relevant:** 2
- **records:** 3  ·  extracted 0  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Jin_2015_PAGE.pdf` | Feng Jin et al., Population Pharmacokinetic Modeling of…, PAGE (2015) | popPK | 10 |  |  | This is a human population PK study for sofosbuvir reporting quantitative central parameters (CL, V, ka) and covariate effects. |

<sub>queue written 2026-12-07 21:43 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abaalkhail_2017 | irrelevant | 0 | 0 | The study evaluates clinical efficacy and safety (SVR rates) rather than pharmacokinetic parameters. |
| PGx | Abaalkhail_2017 | not_relevant | 0 | 0 | The paper reports clinical efficacy (SVR) in a specific HCV genotype setting but does not report pharmacokinetic or pharmacodynamic parameters or effects of human gene variants on the drug. |
| popPK | AbdelMagid_2025 | relevant | 10 | 0 | The paper describes a population PK study of sofosbuvir, but the abstract only describes the model structure and covariates without providing the specific numeric parameter estimates. |
| PGx | AbdelMagid_2025 | not_relevant | 0 | 0 | The study investigates the impact of clinical covariates (weight, ALL, steatosis) on pharmacokinetics, but does not report any genetic variants or pharmacogenomic effects. |
| popPK | Abraham_2014 | irrelevant | 0 | 0 | The paper is a review article discussing clinical efficacy and qualitative properties (renal elimination, CYP interactions) without reporting quantitative PK parameters or compartmental model values. |
| PGx | Abraham_2014 | not_relevant | 0 | 0 | The text provides a general clinical overview and does not report any pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of sofosbuvir. |
| popPK | Abu-Zaied_2020 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro antiviral activity of sofosbuvir analogues, not pharmacokinetic disposition of sofosbuvir itself. |
| PGx | Abu-Zaied_2020 | not_relevant | 0 | 0 | The paper describes the synthesis and antiviral activity of novel sofosbuvir analogues against cell lines; it does not report a pharmacogenomic effect of a human gene variant on the PK or PD of sofosbuvir. |
| popPK | Ahmed_2019 | relevant | 7 | 1 | The paper reports a population PK model (NONMEM) for sofosbuvir/metabolites in humans, but specific disposition parameter values (CL, V, etc.) are not present in the extracted evidence, only concentration data and modeling methods. |
| PGx | Ahmed_2019 | not_relevant | 1 | 0 | The paper reports general pharmacokinetics and correlations with clinical outcomes (Hb nadir, SVR) but does not investigate the impact of specific gene variants or genotypes on these parameters. |
| popPK | Al-Nahari_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for daclatasvir, while sofosbuvir is only mentioned as a co-administered drug. |
| PGx | Al-Nahari_2020 | not_relevant | 0 | 0 | The paper analyzes population pharmacokinetics of daclatasvir based on body weight and albumin, not pharmacogenomic variants affecting sofosbuvir PK/PD. |
| popPK | Ampuero_2015 | irrelevant | 0 | 0 | This is a review article discussing treatment strategies for HCV genotypes 2 and 3, containing no original pharmacokinetic data or quantitative disposition parameters for sofosbuvir. |
| PGx | Ampuero_2015 | not_relevant | 0 | 0 | The paper discusses HCV genotypes and clinical treatment strategies but does not report on human host pharmacogenomic variants affecting the PK or PD of sofosbuvir. |
| popPK | Ampuero_2016 | irrelevant | 0 | 0 | This is a meta-analysis of clinical efficacy (SVR rates) for hepatitis C genotypes, not a pharmacokinetic study. |
| PGx | Ampuero_2016 | not_relevant | 0 | 0 | The paper reports clinical outcomes (SVR rates) based on HCV genotype and treatment duration, not pharmacogenomic effects on sofosbuvir's pharmacokinetic or pharmacodynamic parameters. |
| popPK | Asselah_2015 | irrelevant | 0 | 0 | The paper is a clinical review of treatment regimens for HCV genotype 4 and does not report quantitative pharmacokinetic parameters for sofosbuvir. |
| PGx | Asselah_2015 | not_relevant | 0 | 0 | The paper is a general review of treatment strategies for HCV Genotype 4 and does not report any pharmacogenomic studies linking genetic variants to the pharmacokinetics or pharmacodynamics of sofosbuvir. |
| popPK | Assmus_2022 | irrelevant | 1 | 0 | Sofosbuvir is only listed among sourced test compounds in a COVID-19 repurposing platform; no PK parameters for sofosbuvir are reported, and any exposure data live in supplementary tables not provided. |
| popPK | Balatow_2021 | irrelevant | 2 | 0 | This is a review article without quantitative pharmacokinetic parameter values (CL, V, ka, etc.) for sofosbuvir. |
| PGx | Balatow_2021 | not_relevant | 0 | 0 | This is a general review of the pharmacokinetic and pharmacodynamic properties of sofosbuvir; it does not report a specific pharmacogenomic effect (gene variant) on these parameters. |
| popPK | Bassetto_2018 | irrelevant | 0 | 0 | The paper is a review of patent literature regarding fluorinated nucleosides and does not report original quantitative pharmacokinetic parameter values for sofosbuvir. |
| PGx | Bassetto_2018 | not_relevant | 0 | 0 | The paper is a patent review of fluorinated nucleosides and does not report pharmacogenomic effects on the PK or PD of sofosbuvir. |
| popPK | Bon_2016_PAGE_2 | relevant | 6 | 0 | The study models sofosbuvir PK using a Bateman function, but no specific numeric parameter values are provided in the evidence. |
| popPK | Brieva_2017 | irrelevant | 2 | 0 | The paper is a review article that summarizes pharmacokinetics of the fixed-dose combination, but the provided evidence contains no specific quantitative PK parameter values (e.g., clearance, volume of distribution) for sofosbuvir. |
| PGx | Brieva_2017 | not_relevant | 0 | 0 | The paper is a review of general pharmacokinetic and pharmacodynamic data for sofosbuvir and does not report any gene variant effects (pharmacogenomics). |
| popPK | Brooks_2022 | relevant | 4 | 9 | The study models the pharmacokinetics of sofosbuvir's active metabolite (007-TP) in humans and reports quantitative parameters including a half-life (142 h) and concentration values in the abstract. |
| PGx | Brooks_2022 | not_relevant | 0 | 0 | The study reports non-genetic factors (adherence, demographics) influencing sofosbuvir triphosphate concentrations; no pharmacogenomic variants are reported. |
| popPK | Camarasa_2016 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on the synthesis and in-vitro antiviral activity (EC50) of novel HCV inhibitors, using sofosbuvir only as a reference standard; it contains no pharmacokinetic data. |
| PGx | Camarasa_2016 | not_relevant | 0 | 0 | The paper describes the design and synthesis of novel HCV inhibitors and compares their in vitro potency to sofosbuvir, but does not report any pharmacogenomic effects on sofosbuvir's pharmacokinetics or pharmacodynamics. |
| popPK | Camus_2018 | irrelevant | 0 | 0 | The paper focuses on HCV resistance characterization and susceptibility (EC50) of ledipasvir and velpatasvir, not the pharmacokinetic parameters of sofosbuvir. |
| PGx | Camus_2018 | not_relevant | 0 | 0 | The paper characterizes HCV viral genotype resistance and drug susceptibility, not human pharmacogenomic effects on sofosbuvir PK/PD. |
| popPK | Canini_2016 | irrelevant | 0 | 0 | The study models HCV viral kinetics for danoprevir and mericitabine, not the pharmacokinetics of sofosbuvir. |
| PGx | Canini_2016 | not_relevant | 0 | 0 | The paper models viral kinetics for a different drug combination (danoprevir and mericitabine) and does not involve sofosbuvir or any genetic variants. |
| popPK | Canini_2018 | irrelevant | 0 | 0 | The study focuses on setrobuvir, a different HCV polymerase inhibitor, and does not report pharmacokinetic parameters for sofosbuvir. |
| PGx | Canini_2018 | not_relevant | 0 | 0 | The paper focuses on setrobuvir and HCV subtypes (viral genetics), not the human pharmacogenomics of sofosbuvir. |
| popPK | Carson_2026 | irrelevant | 0 | 0 | Machine learning prediction of HCV treatment response; sofosbuvir only mentioned mechanistically, no PK parameters reported. |
| popPK | Casado_2014 | irrelevant | 0 | 0 | The paper is a review of rilpivirine and mentions sofosbuvir only as a drug with no significant PK interaction, without providing any PK parameters for sofosbuvir. |
| PGx | Casado_2014 | not_relevant | 0 | 0 | The paper discusses pharmacokinetic interactions between rilpivirine and sofosbuvir, not the effect of a gene variant on sofosbuvir PK/PD. |
| popPK | Casida_2017 | irrelevant | 0 | 0 | The paper is a general review of the prodrug concept using sofosbuvir only as a qualitative example, providing no quantitative PK parameters. |
| PGx | Casida_2017 | not_relevant | 0 | 0 | The paper is a review on the general principles of prodrugs and does not report pharmacogenomic studies or specific genotype-based effects on sofosbuvir's PK/PD parameters. |
| popPK | Chahine_2018 | irrelevant | 0 | 0 | This is a clinical review of efficacy and safety, reporting no quantitative pharmacokinetic parameters for sofosbuvir. |
| PGx | Chahine_2018 | not_relevant | 0 | 0 | The paper is a clinical review of efficacy and safety and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Chan_2017 | irrelevant | 0 | 0 | The extracted evidence consists of uninterpretable text artifacts (garbled characters) with no readable information about sofosbuvir or pharmacokinetic parameters. |
| PGx | Chan_2017 | not_relevant | 0 | 0 | The provided text consists of a repetitive character sequence ('q') and numerical labels, containing no pharmacogenomic, PK, or PD data. |
| popPK | Cheng_2016 | irrelevant | 0 | 0 | The study focuses on the in vitro antiviral activity and resistance profile of ledipasvir, not the pharmacokinetics of sofosbuvir. |
| PGx | Cheng_2016 | not_relevant | 0 | 0 | The paper describes the antiviral activity and resistance profile of ledipasvir, not the pharmacogenomics of sofosbuvir PK/PD parameters. |
| PGx | Cholongitas_2014 | not_relevant | 0 | 0 | Review of sofosbuvir efficacy/safety; mentions IL28B genotype only as baseline characteristic, no pharmacogenomic effect on PK/PD parameters. |
| popPK | Chopp_2015 | irrelevant | 1 | 0 | This is a clinical review discussing efficacy and safety without reporting original quantitative pharmacokinetic parameter values for sofosbuvir. |
| PGx | Chopp_2015 | not_relevant | 0 | 0 | The paper is a general review of simeprevir and sofosbuvir that discusses HCV genotypes and the simeprevir Q80K polymorphism, but it does not report pharmacogenomic effects on the pharmacokinetic or pharmacodynamic parameters of sofosbuvir. |
| PGx | Chua_2021 | not_relevant | 3 | 0 | IL28B genotype was assessed only for association with SVR12 (efficacy), not with any PK or PD parameter of sofosbuvir; no genotype-PK/PD effect reported. |
| popPK | Chuang_2016 | irrelevant | 0 | 0 | This is a clinical efficacy study focused on viral response rates, and the provided evidence contains no quantitative pharmacokinetic parameter values (e.g., CL, Vd, half-life). |
| PGx | Chuang_2016 | not_relevant | 1 | 1 | The paper is a phase 3b clinical trial assessing efficacy and safety in a specific population without performing pharmacogenomic analysis or reporting genotype-specific PK/PD parameters. |
| popPK | Cressey_2021 | irrelevant | 1 | 0 | The study is a population pharmacokinetic analysis of daclatasvir, with sofosbuvir serving only as a co-administered drug in the regimen; no quantitative disposition parameters for sofosbuvir are reported. |
| PGx | Cressey_2021 | not_relevant | 0 | 0 | The paper focuses on pediatric pharmacokinetics and dosing predictions for daclatasvir based on weight and age, with no mention of genetic variants or pharmacogenomic influences on drug exposure. |
| PGx | Dao_2016 | not_relevant | 0 | 0 | In vitro antiviral study of sofosbuvir against HEV; no gene variant/genotype effect on sofosbuvir PK/PD parameters. |
| popPK | Dhanalakshmi_2021 | irrelevant | 0 | 0 | Computational docking/SOM virtual screening study of furin inhibitors (GS-441524, grazoprevir); no PK disposition parameters for sofosbuvir. |
| popPK | Dhanalakshmi_2022 | irrelevant | 0 | 0 | The paper focuses on the computational prediction of furin inhibition by GS-441524 and does not contain pharmacokinetic data for sofosbuvir. |
| PGx | Dhanalakshmi_2022 | not_relevant | 0 | 0 | The paper is a computational study on drug repurposing for SARS-CoV-2 and does not contain clinical data on pharmacogenomics or PK/PD parameters for sofosbuvir. |
| popPK | Dietz_2021 | irrelevant | 0 | 0 | The paper is a clinical efficacy study regarding treatment response and resistance patterns, reporting no pharmacokinetic parameters. |
| PGx | Dietz_2021 | not_relevant | 0 | 0 | The paper analyzes clinical efficacy of retreatment regimens and resistance mutations in HCV patients, not the impact of human gene variants on sofosbuvir pharmacokinetics or pharmacodynamics. |
| popPK | Dragoni_2020 | irrelevant | 0 | 0 | The study focuses on in vitro antiviral activity and resistance mechanisms (IC50 values), not pharmacokinetic parameters like clearance or volume of distribution. |
| PGx | Dragoni_2020 | not_relevant | 0 | 0 | The paper describes antiviral activity and viral resistance mutations, not pharmacogenomic effects on PK/PD parameters. |
| popPK | Dvory-Sobol_2019 | irrelevant | 0 | 0 | The study focuses on in vitro viral resistance to velpatasvir, with no pharmacokinetic data for sofosbuvir. |
| PGx | Dvory-Sobol_2019 | not_relevant | 0 | 0 | The paper describes in vitro resistance of the hepatitis C virus (HCV) to velpatasvir, not the pharmacogenomics of sofosbuvir or any other drug. |
| popPK | Evon_2022 | irrelevant | 0 | 0 | The study evaluates patient-reported outcomes (symptoms and functional well-being) in a clinical trial for hepatitis C treatment and does not report pharmacokinetic parameters for sofosbuvir. |
| PGx | Evon_2022 | not_relevant | 0 | 0 | The paper reports a comparative effectiveness study of HCV symptoms and well-being after viral cure, containing no pharmacogenomic data or analysis of PK/PD parameters influenced by genetic variants. |
| popPK | Fenaux_2016 | irrelevant | 0 | 0 | The paper studies a different HCV compound (Compound 1) and its toxicity, using sofosbuvir only as historical context, and reports no pharmacokinetic parameters for sofosbuvir. |
| PGx | Fenaux_2016 | not_relevant | 0 | 0 | The paper describes the toxicity mechanism of an experimental compound by mitochondrial RNA polymerase and does not report any pharmacogenomic effect (gene variant/genotype) on the PK or PD of sofosbuvir. |
| popPK | Franco_2021 | irrelevant | 0 | 0 | In-vitro antiviral efficacy study (EC50/CC50) with sofosbuvir as one of several test agents; no PK disposition parameters reported. |
| popPK | Friborg_2014 | irrelevant | 0 | 0 | In vitro replicon antiviral potency study (EC50 values), not a PK study; no disposition parameters for sofosbuvir. |
| popPK | Gamal_2016 | irrelevant | 2 | 0 | The paper is a review of safety and efficacy in clinical trials, and the provided evidence contains no quantitative pharmacokinetic parameters (CL, V, etc.) for sofosbuvir. |
| PGx | Gamal_2016 | not_relevant | 0 | 0 | The paper is a review of clinical safety and efficacy (SVR rates) and general PK, but does not report specific pharmacogenomic effects of genetic variants on sofosbuvir's PK or PD parameters. |
| popPK | Gane_2019 | irrelevant | 0 | 0 | This is a PK study of glecaprevir/pibrentasvir, not sofosbuvir; sofosbuvir appears only as prior treatment history, and no sofosbuvir disposition parameters are reported. |
| PGx | Gentile_2014 | not_relevant | 0 | 0 | Paper reviews asunaprevir PK/PD; sofosbuvir only mentioned as combination therapy, no gene variant effect on sofosbuvir PK/PD reported. |
| popPK | Gentile_2014_2 | irrelevant | 0 | 0 | The paper is a review of investigational HCV polymerase inhibitors and does not report original quantitative pharmacokinetic parameters for sofosbuvir. |
| PGx | Gentile_2014_2 | not_relevant | 0 | 0 | The paper is a review of investigational polymerase inhibitors for HCV and does not report pharmacogenomic effects of sofosbuvir. |
| popPK | German_2018 | irrelevant | 1 | 0 | The paper is a review summarizing drug-drug interactions without providing original quantitative PK disposition parameters (CL, V, etc.) for sofosbuvir in the provided text. |
| PGx | German_2018 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions (DDIs) of sofosbuvir/ledipasvir, not pharmacogenomic effects (gene variants) on its PK or PD parameters. |
| popPK | Gohel_2020 | irrelevant | 0 | 0 | The study focuses on clinical efficacy and safety of sofosbuvir in hemodialysis patients and does not report quantitative pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| PGx | Gohel_2020 | not_relevant | 0 | 0 | The paper reports clinical efficacy (SVR) and safety of sofosbuvir in hemodialysis patients but does not analyze genetic variants or their impact on pharmacokinetic/pharmacodynamic parameters. |
| popPK | Good_2020 | irrelevant | 0 | 0 | This is a preclinical PK study of AT-527/AT-511, a different drug; sofosbuvir appears only as a comparator with EC50 values, not as the subject of PK parameter reporting. |
| popPK | Guinan_2022 | irrelevant | 0 | 0 | This is a medicinal chemistry and in vitro antiviral efficacy study that does not report pharmacokinetic disposition parameters (CL, V, t1/2) for sofosbuvir. |
| PGx | Guinan_2022 | not_relevant | 0 | 0 | The paper describes the synthesis and antiviral activity of new nucleoside analogues compared to Sofosbuvir, but does not investigate genetic variants or their effects on Sofosbuvir's pharmacokinetics or pharmacodynamics. |
| popPK | Guo_2019 | irrelevant | 0 | 0 | The paper focuses on the discovery and in-vitro screening of new chemical entities (sofosbuvir derivatives) for anti-HCV activity, providing no pharmacokinetic data or disposition parameters for sofosbuvir. |
| PGx | Guo_2019 | not_relevant | 0 | 0 | The paper describes the synthesis and in vitro/in vitro metabolic properties of novel sofosbuvir analogs, not the effect of a genetic variant on sofosbuvir pharmacokinetics or pharmacodynamics. |
| popPK | Hafez_2018 | irrelevant | 0 | 0 | The paper is a review of ravidasvir, a different drug, and does not provide pharmacokinetic data for sofosbuvir. |
| PGx | Hafez_2018 | not_relevant | 0 | 0 | The paper describes the clinical efficacy and general pharmacokinetic properties of ravidasvir, but does not report any specific pharmacogenomic effects of sofosbuvir. |
| popPK | Han_2019 | irrelevant | 0 | 0 | The study assesses in vitro antiviral susceptibility (EC50) of HCV to sofosbuvir, not pharmacokinetic disposition parameters. |
| PGx | Han_2019 | not_relevant | 0 | 0 | The study evaluates viral susceptibility to sofosbuvir across HCV genotypes, not human pharmacogenomic effects on drug PK or PD. |
| popPK | He_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and antiviral activity of chlorcyclizine, with sofosbuvir only mentioned as a comparator in synergy tests, and no PK parameters for sofosbuvir are reported. |
| PGx | He_2015 | not_relevant | 0 | 0 | The paper describes the antiviral mechanism and PK of chlorcyclizine, but does not report any pharmacogenomic effects on the PK/PD of sofosbuvir. |
| popPK | Hong_2020 | irrelevant | 0 | 0 | The paper is a clinical review of drug-drug interactions for multiple HCV drugs, not a primary pharmacokinetic study reporting disposition parameters (CL, V, ka, etc.) for sofosbuvir. |
| PGx | Hong_2020 | not_relevant | 0 | 0 | The paper reviews drug-drug interactions (DDIs) and does not report pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Huang_2025 | irrelevant | 0 | 0 | The study is a randomized controlled trial evaluating clinical efficacy (SVR) and virological outcomes, not a pharmacokinetic study reporting disposition parameters for sofosbuvir. |
| PGx | Huang_2025 | not_relevant | 0 | 0 | The study compares treatment regimens and reports viral efficacy (SVR), not pharmacogenomic effects on pharmacokinetics or pharmacodynamics. |
| popPK | Indolfi_2022 | irrelevant | 1 | 0 | The paper reports pharmacokinetics for a fixed-dose combination where sofosbuvir is a component, but the provided abstract does not contain specific quantitative PK parameters (CL, V, etc.) for sofosbuvir itself. |
| PGx | Indolfi_2022 | not_relevant | 0 | 0 | The paper reports pharmacokinetics in adolescents but does not investigate the impact of specific gene variants or genotypes on drug exposure. |
| popPK | Ing_2020 | irrelevant | 2 | 0 | This is a review paper discussing drug-drug interaction potentials and mechanistic considerations, containing no original quantitative PK parameter values for sofosbuvir. |
| PGx | Ing_2020 | not_relevant | 0 | 0 | The paper reviews drug-drug interactions between DAA agents and drugs of abuse (opioids, alcohol, etc.), but does not report pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Jonas_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of glecaprevir and pibrentasvir, not sofosbuvir, which is only mentioned as a comparator/alternative treatment. |
| PGx | Jonas_2020 | not_relevant | 0 | 0 | The study evaluates the pharmacokinetics and efficacy of glecaprevir/pibrentasvir, not sofosbuvir, and does not report any pharmacogenomic effects based on gene variants or genotypes. |
| popPK | Jonas_2024 | irrelevant | 2 | 0 | The study mentions population pharmacokinetic simulations and intensive PK for dose appropriateness, but it is primarily a clinical efficacy study (Phase 2) reporting SVR rates and safety, and no quantitative PK parameter values (CL, V, ka, etc.) are provided in the text. |
| PGx | Jonas_2024 | not_relevant | 1 | 0 | The study evaluates the safety and PK of sofosbuvir-velpatasvir based on age and weight cohorts in children, but does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Jukič_2021 | irrelevant | 0 | 0 | In silico virtual screening/docking study on SARS-CoV-2 RdRp; sofosbuvir is only a structural reference ligand, with no PK parameters reported. |
| popPK | Kao_2016 | irrelevant | 2 | 0 | The study is a clinical efficacy trial that references a population PK model and qualitative comparisons but does not report quantitative disposition parameter values (e.g., CL, V, Q) for sofosbuvir in the text; specific PK data are deferred to supplementary tables (Table S4, S5) which are not provided. |
| PGx | Kao_2016 | not_relevant | 0 | 0 | The paper reports clinical efficacy and safety of sofosbuvir but does not investigate the influence of host gene variants or pharmacogenomics on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Karaźniewicz-Łada_2021 | irrelevant | 0 | 0 | This is a review of pharmacokinetic interactions among antiepileptic drugs (CBD, cenobamate, etc.); sofosbuvir is not mentioned anywhere in the evidence. |
| popPK | Keating_2016 | irrelevant | 0 | 0 | This is a review of daclatasvir (an NS5A inhibitor) and does not report quantitative pharmacokinetic parameters for sofosbuvir. |
| PGx | Keating_2016 | not_relevant | 0 | 0 | The paper is a clinical review of daclatasvir's efficacy and safety in HCV treatment and does not report any pharmacogenomic data or genotype-based changes in pharmacokinetic or pharmacodynamic parameters for sofosbuvir. |
| popPK | Khosa_2021 | irrelevant | 0 | 0 | The study is a clinical efficacy trial reporting virological response rates (SVR, EVR) and side effects, not pharmacokinetic parameters. |
| PGx | Khosa_2021 | not_relevant | 0 | 0 | The paper reports clinical efficacy (virological response) of sofosbuvir in children but does not analyze the impact of host gene variants or genotypes on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Kirby_2015 | irrelevant | 2 | 0 | The text is a review summary without specific quantitative PK parameter values (CL, V, etc.) in the provided evidence. |
| PGx | Kirby_2015 | not_relevant | 1 | 1 | The paper describes general PK/PD profiles and disease-state effects (HCV infection) but explicitly states that demographic variables do not influence exposure, with no specific pharmacogenomic data reported. |
| popPK | Kohli_2015 | irrelevant | 0 | 0 | The study is a clinical efficacy trial evaluating sustained virologic response (SVR) and does not report any pharmacokinetic parameters for sofosbuvir. |
| PGx | Kohli_2015 | not_relevant | 0 | 0 | The paper reports clinical trial outcomes (SVR12 rates) and predictors such as HCV genotype, but does not investigate how host gene variants affect pharmacokinetic (PK) or pharmacodynamic (PD) parameters of sofosbuvir. |
| popPK | Kumaree_2023 | irrelevant | 0 | 0 | In silico docking study of papaya phytochemicals against Zika virus NS5; sofosbuvir is only a docking reference ligand, with no PK disposition parameters. |
| popPK | Lampejo_2022 | irrelevant | 0 | 0 | This is a narrative review of clinical efficacy for Hepatitis E treatment, not a pharmacokinetic study, and it does not report quantitative PK parameters (CL, V, etc.) for sofosbuvir. |
| PGx | Lampejo_2022 | not_relevant | 0 | 0 | The paper is a review of sofosbuvir's antiviral efficacy in HEV infection and does not report any pharmacogenomic studies or genotype-based effects on pharmacokinetic/pharmacodynamic parameters. |
| popPK | Laouénan_2014 | irrelevant | 0 | 0 | This is a PK-viral kinetic study of telaprevir/boceprevir, Peg-IFN and RBV; sofosbuvir is only mentioned as an approved comparator and no sofosbuvir PK parameters are reported. |
| popPK | Lee_2016 | irrelevant | 0 | 0 | The study focuses on the antiviral mechanism of a resveratrol tetramer (vitisin B), with sofosbuvir used only as a comparator in combination assays, and no PK parameters for sofosbuvir are reported. |
| PGx | Lee_2016 | not_relevant | 0 | 0 | The paper focuses on the antiviral mechanism of a new compound (vitisin B) and its synergy with sofosbuvir, without reporting any pharmacogenomic effects of genetic variants on sofosbuvir PK or PD parameters. |
| popPK | Lee_2017 | irrelevant | 0 | 0 | This is a narrative review of sofosbuvir/velpatasvir for HCV treatment efficacy, containing no pharmacokinetic models, disposition parameters, or numeric PK values. |
| PGx | Lee_2017 | not_relevant | 0 | 0 | The paper is a review of the drug combination sofosbuvir/velpatasvir and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The study reports clinical outcomes (eGFR evolution) rather than pharmacokinetic parameters such as clearance or volume for sofosbuvir. |
| PGx | Liu_2020 | not_relevant | 0 | 0 | The paper investigates nephrotoxicity (eGFR decline) associated with sofosbuvir use but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Llaneras_2017 | irrelevant | 0 | 0 | This is a narrative review on the clinical efficacy and safety of treating Hepatitis C genotype 4, containing no pharmacokinetic data or quantitative disposition parameters for sofosbuvir. |
| PGx | Llaneras_2017 | not_relevant | 0 | 0 | The paper discusses HCV genotype 4 treatment efficacy and safety, not how a human pharmacogenomic variant affects the PK/PD of sofosbuvir. |
| popPK | Maiti_2016 | irrelevant | 0 | 0 | The paper is a synthetic chemistry study reporting the anti-HCV activity (EC50) of novel prodrugs in vitro, with no pharmacokinetic parameters or disposition data for sofosbuvir. |
| PGx | Maiti_2016 | not_relevant | 0 | 0 | The paper focuses on the synthesis and anti-HCV activity of new prodrugs, with no data on pharmacogenomics, PK/PD parameters, or genotype effects for sofosbuvir. |
| popPK | Maughan_2018 | irrelevant | 0 | 0 | The paper is a review of pegylated interferon alpha 2a, not a pharmacokinetic study of sofosbuvir. |
| PGx | Maughan_2018 | not_relevant | 0 | 0 | The paper reviews pegylated interferon alpha 2a, not sofosbuvir. |
| PGx | McQuaid_2015 | not_relevant | 0 | 0 | Review of sofosbuvir pharmacology; no gene variant/genotype effect on PK/PD parameters reported (IL-28B mentioned only as efficacy predictor, not PK/PD). |
| popPK | Miller_2017 | irrelevant | 2 | 0 | The paper is a review that mentions pharmacokinetics but does not report specific quantitative disposition parameters (CL, V, etc.) for sofosbuvir in the provided text. |
| PGx | Miller_2017 | not_relevant | 0 | 0 | The paper is a general review of sofosbuvir-velpatasvir efficacy and safety and does not report any pharmacogenomic effects (gene variants changing PK/PD parameters). |
| PGx | Mir_2017 | not_relevant | 2 | 3 | Discusses HCV genotype (viral) and drug–drug interactions, not host gene variants affecting sofosbuvir PK/PD parameters. |
| popPK | Mogalian_2018 | relevant | 8 | 1 | The study reports quantitative PK parameters (AUC) for sofosbuvir in humans, but the specific numeric values are not present in the provided abstract text, only qualitative comparisons and relative changes (~100%). |
| PGx | Mogalian_2018 | not_relevant | 0 | 0 | The study examines pharmacokinetics in the context of hepatic impairment (phenotype/organ function) rather than specific genetic variants or genotypes, so it does not report a pharmacogenomic effect. |
| popPK | Moshyk_2016 | irrelevant | 0 | 0 | This is a cost-effectiveness and economic evaluation study, not a pharmacokinetic study, and it reports no PK parameters (CL, V, etc.) for sofosbuvir. |
| PGx | Moshyk_2016 | not_relevant | 0 | 0 | The paper is a cost-effectiveness analysis of HCV treatment regimens and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of sofosbuvir. |
| popPK | Mumtaz_2017 | irrelevant | 0 | 0 | The study focuses on in-vitro antiviral activity and intracellular metabolite concentrations, not pharmacokinetic parameters like clearance or volume. |
| PGx | Mumtaz_2017 | not_relevant | 0 | 0 | The paper discusses cell-line differences in drug metabolism but does not report pharmacogenomic effects (gene variants) on PK/PD. |
| popPK | Najjar_2019 | irrelevant | 0 | 0 | The paper is a general review of prodrugs and does not contain original quantitative pharmacokinetic parameters or data for sofosbuvir. |
| PGx | Najjar_2019 | not_relevant | 0 | 0 | The paper is a general review of prodrugs and does not mention sofosbuvir or specific pharmacogenomic variants affecting its PK/PD. |
| popPK | Nakamura_2016 | irrelevant | 0 | 0 | The paper is a review summarizing the efficacy and safety of sofosbuvir therapy, not a pharmacokinetic study reporting quantitative disposition parameters. |
| PGx | Nakamura_2016 | not_relevant | 0 | 0 | The paper is a general review on the efficacy and safety of sofosbuvir treatment and does not report pharmacogenomic effects on PK or PD parameters. |
| popPK | Narayanan_2014 | irrelevant | 0 | 0 | The paper reports adverse event and efficacy data for a clinical trial, not pharmacokinetic parameters like clearance or volume of distribution. |
| PGx | Narayanan_2014 | not_relevant | 0 | 0 | The study compares adverse event profiles and efficacy of two treatment regimens but contains no pharmacogenomic data or analysis of gene variants affecting pharmacokinetics or pharmacodynamics. |
| popPK | Netzler_2019 | irrelevant | 0 | 0 | The study is an in-vitro antiviral efficacy assessment (EC50/CC50) for HEV, not a pharmacokinetic study, and contains no PK disposition parameters. |
| PGx | Netzler_2019 | not_relevant | 0 | 0 | The paper evaluates antiviral efficacy of sofosbuvir against HEV in vitro but does not report pharmacogenomic effects on its PK or PD parameters. |
| popPK | Nguyen_2019 | irrelevant | 0 | 0 | In vitro antiviral study of a tylophorine intermediate; sofosbuvir is only a co-treatment comparator, with no PK parameters for sofosbuvir. |
| popPK | Nguyen_2020 | irrelevant | 0 | 0 | The paper is an in vitro virology study testing NS5A inhibitor efficacy (EC50) against HCV replicons, not a pharmacokinetic study of sofosbuvir. |
| PGx | Nguyen_2020 | not_relevant | 0 | 0 | The study examines viral genotype effects on NS5A inhibitor efficacy (EC50), not human pharmacogenomic variants affecting sofosbuvir pharmacokinetics or pharmacodynamics. |
| popPK | Nyström_2025 | irrelevant | 0 | 0 | The paper is an in-vitro antiviral efficacy study, not a pharmacokinetic study, and sofosbuvir is a comparator/repurposing candidate rather than the subject of PK parameter estimation. |
| PGx | Nyström_2025 | not_relevant | 0 | 0 | The study assesses in vitro antiviral activity of remdesivir and sofosbuvir against TBEV, but does not report any pharmacogenomic effects on their pharmacokinetic or pharmacodynamic parameters in humans. |
| popPK | Panjasawatwong_2024 | irrelevant | 0 | 0 | The study reports population PK parameters for ravidasvir, with sofosbuvir only serving as a co-administered drug in the regimen, not the subject of the PK modeling. |
| PGx | Panjasawatwong_2024 | not_relevant | 0 | 0 | The study reports population pharmacokinetics of ravidasvir, not sofosbuvir, and evaluates non-genetic covariates such as antiretroviral therapy, sex, and body composition. |
| popPK | Perazzo_2020 | irrelevant | 0 | 0 | Systematic review/meta-analysis of generic DAA efficacy (SVR rates) with no PK parameters for sofosbuvir; no numeric disposition values present. |
| PGx | Piekarska_2020 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype effects on sofosbuvir PK or PD parameters are reported; only HCV genotype and treatment history effects on SVR. |
| PGx | Pol_2017 | not_relevant | 0 | 0 | No pharmacogenomic/genotype-variant effect on sofosbuvir PK or PD parameters is reported; only clinical predictors of SVR. |
| popPK | Popp_2022 | irrelevant | 0 | 0 | The paper is a systematic review of ivermectin for COVID-19 and contains no pharmacokinetic data for sofosbuvir. |
| PGx | Popp_2022 | not_relevant | 0 | 0 | The paper reviews the efficacy of ivermectin for treating or preventing COVID-19 and does not involve sofosbuvir, pharmacokinetics, or pharmacogenomics. |
| popPK | Punzalan_2015 | irrelevant | 0 | 0 | The paper is a clinical efficacy study (observational) reporting virologic response rates, not a pharmacokinetic study, and contains no quantitative PK parameters (CL, V, t1/2) for sofosbuvir. |
| PGx | Punzalan_2015 | not_relevant | 0 | 0 | The paper reports clinical efficacy (SVR) and tolerability of the drug regimen but does not investigate or report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Qing_2016 | irrelevant | 0 | 0 | The study is an in-vitro antiviral efficacy and resistance analysis of NITD008 and sofosbuvir, containing no pharmacokinetic or disposition parameter data. |
| PGx | Qing_2016 | not_relevant | 0 | 0 | The paper reports a pharmacodynamic resistance mutation in the viral NS5B polymerase, which is a mechanism of drug resistance, not a pharmacogenomic effect of human genetic variants on the PK/PD of sofosbuvir. |
| popPK | Rivero-Juarez_2018 | irrelevant | 2 | 0 | This is a review article summarizing PK/PD data, but no specific quantitative disposition parameters (CL, V, etc.) for sofosbuvir are present in the provided evidence text. |
| PGx | Rivero-Juarez_2018 | not_relevant | 0 | 0 | The text is a review of the pharmacokinetics and pharmacodynamics of a drug combination and does not report pharmacogenomic (gene variant) effects on PK or PD parameters. |
| popPK | Rower_2015 | irrelevant | 0 | 0 | The study models the pharmacokinetics of ribavirin (and its intracellular metabolites), not sofosbuvir, which is only a co-administered drug. |
| PGx | Rower_2015 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics of ribavirin and its correlation with clinical outcomes, but does not investigate any genetic variants affecting the pharmacokinetics or pharmacodynamics of sofosbuvir. |
| popPK | Rower_2015_2 | irrelevant | 3 | 1 | The study reports cellular concentrations and intracellular half-lives of phosphorylated metabolites, but lacks quantitative systemic population pharmacokinetic parameters (e.g., clearance, volume of distribution) for the drug. |
| PGx | Rower_2015_2 | not_relevant | 1 | 0 | The paper reports a method for measuring intracellular drug concentrations but does not investigate or report pharmacogenomic effects of genetic variants. |
| popPK | Ruiz_2021 | irrelevant | 0 | 0 | This is a clinical efficacy study assessing SVR12 and safety in HCV patients, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, ka, etc.) for sofosbuvir. |
| PGx | Ruiz_2021 | not_relevant | 2 | 5 | The study reports on the clinical efficacy of sofosbuvir in patients with inherited blood disorders (sickle cell, thalassemia) and HCV resistance mutations, not on how human gene variants affect the pharmacokinetics or pharmacodynamics of sofosbuvir. |
| popPK | Saha_2022 | irrelevant | 0 | 0 | The paper is a review on electron diffraction crystallography and does not contain any pharmacokinetic data for sofosbuvir. |
| PGx | Saha_2022 | not_relevant | 0 | 0 | The paper is a technical review of electron diffraction for crystallography and does not discuss pharmacogenomics, sofosbuvir, or any PK/PD parameters. |
| popPK | Sahuc_2019 | irrelevant | 0 | 0 | The study investigates a new HCV inhibitor (dehydrojuncusol) and its combination with sofosbuvir in cell culture, containing no pharmacokinetic parameters or disposition data for sofosbuvir. |
| PGx | Sahuc_2019 | not_relevant | 0 | 0 | The paper investigates a new antiviral compound (dehydrojuncusol) and its interaction with HCV, but does not report any pharmacogenomic effects (gene variants affecting PK/PD) on sofosbuvir. |
| popPK | Saxena_2016 | irrelevant | 0 | 0 | The study focuses on safety and efficacy outcomes (SVR, adverse events) rather than reporting quantitative pharmacokinetic parameters like clearance, volume, or half-life. |
| PGx | Saxena_2016 | not_relevant | 0 | 0 | The paper analyzes sofosbuvir safety and efficacy based on renal function (eGFR), not on genetic variants or pharmacogenomic phenotypes. |
| popPK | Schwarz_2020 | relevant | 4 | 3 | The study reports non-compartmental exposure metrics (AUC, Cmax) for sofosbuvir and its metabolite, but lacks the specific compartmental parameter values (CL, V, Q, ka) required for a population-PK model extraction. |
| PGx | Schwarz_2020 | not_relevant | 0 | 0 | The paper evaluates the safety and efficacy of ledipasvir-sofosbuvir in pediatric patients and reports PK data, but it does not assess the effect of specific genetic variants (pharmacogenomics) on the drug's pharmacokinetics or pharmacodynamics. |
| popPK | Serfaty_2015 | irrelevant | 0 | 0 | The paper is a clinical review on treatment optimization and response predictors, containing no pharmacokinetic data or quantitative disposition parameters for sofosbuvir. |
| PGx | Serfaty_2015 | not_relevant | 1 | 0 | The text discusses HCV viral genotypes and mutations as predictors of response, but does not report human pharmacogenomic variants affecting sofosbuvir PK or PD. |
| PGx | Shiha_2021 | not_relevant | 0 | 0 | Clinical trial comparing Catvira vs SOF+RBV efficacy/safety; no gene variant, genotype, or pharmacogenomic effect on sofosbuvir PK/PD reported. |
| popPK | Smirne_2021 | irrelevant | 0 | 0 | The paper is a clinical efficacy and safety study of sofosbuvir-based therapies for HCV cirrhosis, reporting virological response rates and adverse events, but it contains no pharmacokinetic parameter estimation (e.g., CL, V, ka). |
| PGx | Smirne_2021 | not_relevant | 0 | 0 | The study investigates the efficacy and safety of sofosbuvir-based therapies in HCV genotype 2 cirrhosis patients, focusing on ribavirin dose and virological response, without reporting pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters of sofosbuvir. |
| popPK | Smith_2016 | irrelevant | 0 | 0 | The paper is a review of daclatasvir, and sofosbuvir is only mentioned as a co-administered comparator/combination agent without any specific PK parameter values reported for sofosbuvir itself. |
| PGx | Smith_2016 | not_relevant | 0 | 0 | The paper reviews daclatasvir pharmacology and efficacy, with no specific report of pharmacogenomic effects on PK or PD parameters. |
| popPK | Soriano_2017 | irrelevant | 1 | 0 | This is a review paper covering pharmacokinetics, efficacy, and safety, but it does not report original quantitative population-pharmacokinetic parameter values (CL, V, etc.) for sofosbuvir. |
| PGx | Soriano_2017 | not_relevant | 0 | 0 | The paper reviews the fixed-dose co-formulation of sofosbuvir, velpatasvir, and voxilaprevir, focusing on efficacy and safety, but does not report pharmacogenomic effects on PK or PD parameters. |
| popPK | Swallow_2016 | irrelevant | 0 | 0 | The paper is a clinical efficacy comparison (indirect treatment comparison) reporting SVR rates, with no pharmacokinetic parameters for sofosbuvir. |
| PGx | Swallow_2016 | not_relevant | 0 | 0 | The paper compares clinical efficacy (SVR12) and safety of two regimens but does not report pharmacokinetic or pharmacodynamic parameters modified by gene variants. |
| popPK | Talavera_2017 | irrelevant | 1 | 0 | The paper is a review of drug-drug interactions that qualitatively discusses sofosbuvir's profile without reporting specific quantitative PK parameters or numeric values. |
| PGx | Talavera_2017 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions (DDIs) and metabolic pathways (CYP3A4, P-gp) but does not report pharmacogenomic effects (genetic variants) on sofosbuvir PK/PD parameters. |
| popPK | Thiagarajan_2015 | irrelevant | 0 | 0 | This is a review article discussing clinical efficacy and treatment strategies for difficult-to-treat Hepatitis C groups, with no reporting of quantitative pharmacokinetic parameters for sofosbuvir. |
| PGx | Thiagarajan_2015 | not_relevant | 0 | 0 | The paper is a clinical review discussing treatment strategies for difficult-to-treat hepatitis C groups (e.g., genotype 3, HIV coinfection, post-transplant) and does not report any pharmacogenomic analysis of gene variants affecting the pharmacokinetics or pharmacodynamics of sofosbuvir. |
| popPK | Tong_2014 | irrelevant | 0 | 0 | The study focuses on in vivo emergence of resistance mutations (NS5B) and phenotypic susceptibility (EC50/EC90) to HCV polymerase inhibitors, not on pharmacokinetic disposition parameters (CL, V, t1/2) for sofosbuvir. |
| PGx | Tong_2014 | not_relevant | 0 | 0 | The paper reports on drug resistance to sofosbuvir and mericitabine caused by a viral mutation (HCV NS5B L159F/L320F), not a human pharmacogenomic variant affecting PK or PD. |
| popPK | Toussaint-Miller_2015 | irrelevant | 0 | 0 | This is a clinical review of treatment outcomes for HCV genotype 1 in specific populations and does not report quantitative pharmacokinetic parameters for sofosbuvir. |
| PGx | Toussaint-Miller_2015 | not_relevant | 0 | 0 | The paper is a clinical review of HCV treatment in specific populations (e.g., renal impairment, pregnancy) and does not report pharmacogenomic effects of host gene variants on sofosbuvir pharmacokinetics or pharmacodynamics. |
| popPK | Tsai_2023 | irrelevant | 0 | 0 | The study evaluates renal function (eGFR) changes, not the pharmacokinetic parameters (CL, V, t1/2) of sofosbuvir. |
| PGx | Tsai_2023 | not_relevant | 0 | 0 | The study investigates renal function changes in HIV/HCV co-infected patients treated with sofosbuvir and does not examine the impact of specific gene variants or genotypes on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Tseng_2017 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of celastrol's anti-HCV activity, and sofosbuvir is only used as a co-administered comparator in drug combination assays with no pharmacokinetic parameters reported. |
| PGx | Tseng_2017 | not_relevant | 0 | 0 | The paper investigates the antiviral mechanism of celastrol and its combination with sofosbuvir, but it does not report any pharmacogenomic effects on the pharmacokinetic or pharmacodynamic parameters of sofosbuvir. |
| popPK | Turki_2024 | irrelevant | 0 | 0 | The paper is about biomedical relation classification using MeSH keywords and machine learning, not pharmacokinetics. |
| PGx | Turki_2024 | not_relevant | 0 | 0 | The paper describes a machine learning method for biomedical relation classification using MeSH keywords and does not investigate pharmacogenomic effects on sofosbuvir. |
| popPK | Vicenti_2018 | irrelevant | 0 | 0 | The study is an in vitro virology assay evaluating anti-Zika virus compounds, not a pharmacokinetic study of sofosbuvir. |
| PGx | Vicenti_2018 | not_relevant | 0 | 0 | The paper focuses on Zika virus cell culture assays and does not investigate genetic variants affecting the pharmacokinetics or pharmacodynamics of sofosbuvir. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | The paper focuses on the discovery and synergy of HCV NS4B inhibitors, where sofosbuvir is only mentioned as a co-administered comparator for synergy testing, with no PK parameters reported. |
| PGx | Wang_2015 | not_relevant | 0 | 0 | The paper reports on the discovery and synergistic effects of a new HCV NS4B inhibitor, but does not investigate pharmacogenomic effects on the PK or PD parameters of sofosbuvir. |
| popPK | Wisløff_2018 | irrelevant | 0 | 0 | This is a health-economic cost-effectiveness evaluation of hepatitis C treatments; sofosbuvir appears only as a treatment comparator with prices and SVR rate ratios, with no PK parameters (CL, V, ka, half-life, or population-PK model) reported. |
| popPK | Wong_2021 | irrelevant | 0 | 0 | The study is a real-world clinical efficacy and safety trial reporting virological response rates (SVR12) rather than pharmacokinetic parameters. |
| PGx | Wong_2021 | not_relevant | 0 | 0 | The study is a real-world clinical efficacy and safety analysis for HCV patients; it does not investigate any pharmacogenomic variants or their effect on sofosbuvir's pharmacokinetic or pharmacodynamic parameters. |
| popPK | Xie_2020 | irrelevant | 0 | 0 | In vitro SARS-CoV-2 antiviral screening study; sofosbuvir only tested as an inactive compound, no PK parameters reported. |
| popPK | Xu_2017 | irrelevant | 0 | 0 | In-vitro antiviral/biochemical study of sofosbuvir against DENV; no PK disposition parameters (CL, V, ka, half-life, population-PK model) reported. |
| popPK | Younossi_2018 | irrelevant | 0 | 0 | The paper evaluates health-related quality of life and virologic response, reporting no pharmacokinetic parameters for sofosbuvir. |
| PGx | Younossi_2018 | not_relevant | 0 | 0 | The paper assesses Health-Related Quality of Life (HRQL) and SVR rates, not the effect of genetic variants on sofosbuvir's pharmacokinetics or pharmacodynamics. |
| PGx | Yun_2020 | not_relevant | 0 | 0 | This is a cost-utility modeling study of DAA regimens; no gene variant/genotype/phenotype effects on sofosbuvir PK or PD parameters are reported. |
| popPK | Zalawadiya_2020 | irrelevant | 0 | 0 | The paper reports viral load trends and efficacy data (SVR12) in heart transplant recipients, containing no pharmacokinetic parameters (CL, V, ka) for sofosbuvir. |
| PGx | Zalawadiya_2020 | not_relevant | 0 | 0 | The paper describes HCV viral load trends in heart transplant recipients by CKD stage but does not report a pharmacogenomic effect (gene variant/genotype) on the PK or PD of sofosbuvir. |
| popPK | Zeng_2017 | irrelevant | 0 | 0 | The paper is a clinical efficacy study (SVR12 rates) that only mentions the collection of pharmacokinetic data without reporting any quantitative PK parameters or values for sofosbuvir. |
| PGx | Zeng_2017 | not_relevant | 0 | 0 | The study compares generic vs brand-name bioequivalence and efficacy in HCV patients, but does not investigate the effect of specific gene variants or genotypes on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Zhai_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug GP205, with sofosbuvir used only as a comparator in in vitro combination assays. |
| PGx | Zhai_2018 | not_relevant | 0 | 0 | The paper describes preclinical pharmacokinetics of a new drug (GP205) in animal models and does not report any human pharmacogenomic effects on the PK/PD of sofosbuvir. |
| popPK | Zhen_2017 | irrelevant | 0 | 0 | This is a medicinal chemistry study reporting in vitro potency (EC50) of novel analogs against HCV replicons, not a pharmacokinetic study of sofosbuvir. |
| PGx | Zhen_2017 | not_relevant | 2 | 1 | The paper reports a viral genotype effect on drug potency (PD) in an in vitro cell model, not a human pharmacogenomic effect on PK/PD parameters. |
| popPK | Zhou_2016 | irrelevant | 0 | 0 | The paper focuses on NS5A polymorphisms and resistance to daclatasvir, not the pharmacokinetics of sofosbuvir. |
| PGx | Zhou_2016 | not_relevant | 0 | 0 | The paper investigates the impact of HCV NS5A polymorphisms on response to daclatasvir, not pharmacogenomic effects on the PK/PD of sofosbuvir. |
| popPK | Zitzmann_2026 | irrelevant | 0 | 0 | The study focuses on viral kinetic modeling of bemnifosbuvir and ruzasvir in HCV patients; sofosbuvir is only mentioned as a comparator in the introduction, and no pharmacokinetic parameters for it are reported. |
| PGx | Zitzmann_2026 | not_relevant | 0 | 0 | The paper studies the antiviral efficacy of bemnifosbuvir and ruzasvir in HCV patients and does not report pharmacogenomic effects on the PK or PD of sofosbuvir. |
| popPK | deLemos_2014 | irrelevant | 0 | 0 | The paper is a general review of HCV treatment paradigms and contains no quantitative pharmacokinetic parameters for sofosbuvir. |
| PGx | deLemos_2014 | not_relevant | 0 | 0 | The text is a general overview of hepatitis C treatment paradigms and sofosbuvir's mechanism/efficacy, containing no information on gene variants or their impact on PK/PD parameters. |
| popPK | de_2019 | irrelevant | 0 | 0 | This is an in vitro/in vivo antiviral efficacy study of sofosbuvir against yellow fever virus in mice; no PK disposition parameters (CL, V, ka, half-life, or population-PK model) for sofosbuvir are reported. |
| popPK | van_2021 | irrelevant | 0 | 1 | The paper models uprifosbuvir (a different prodrug) and its metabolites M5/M6, not sofosbuvir; no sofosbuvir PK parameters are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsofosbuvir%5D&amp;body=Drug%3A%20sofosbuvir%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sofosbuvir%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 21:43 UTC</sub>
