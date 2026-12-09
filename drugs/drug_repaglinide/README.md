<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A10B&quot;,&quot;href&quot;:&quot;atc/A10B.md&quot;},{&quot;label&quot;:&quot;repaglinide&quot;}]"></div>

# repaglinide

- **generic name:** repaglinide
- **ATC codes:** `A10BD14`, `A10BX02`
- **DrugBank:** [DB00912](https://go.drugbank.com/drugs/DB00912) · **PubChem:** [CID 65981](https://pubchem.ncbi.nlm.nih.gov/compound/65981)
- **molar mass:** 452.5857 g/mol (C27H36N2O4) — DrugBank
- **groups:** approved, investigational

## About

Repaglinide is a meglitinide-class medication used to control blood sugar in type 2 diabetes. It is administered orally, usually as tablets or capsules, and is well absorbed through the gut. The drug is authorised for use in the European Union and is available under various brand names worldwide.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2195995](https://www.wikidata.org/wiki/Q2195995), [Wikipedia](https://en.wikipedia.org/wiki/Repaglinide?oldid=1379956534) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| repaglinide | parent | 452.586 | C27H36N2O4 | DrugBank | [65981](https://pubchem.ncbi.nlm.nih.gov/compound/65981) | Asaumi_2019, Doki_2018, Ruzilawati_2010 |
| gemfibrozil | metabolite | 250.338 | C15H22O3 | PubChem | [3463](https://pubchem.ncbi.nlm.nih.gov/compound/3463) | Doki_2018 |
| gemfibrozil 1-O-β glucuronide | metabolite | 426.462 | C21H30O9 | PubChem | [88127](https://pubchem.ncbi.nlm.nih.gov/compound/88127) | Doki_2018 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_rif, is_liver1_rif, int_liver1…</sub> | [Asaumi_2019_nlmixr2lib_rifampicin_pbpk](drugs/drug_repaglinide/Repaglinide_Asaumi2019_nlmixr2lib_rifampicin_pbpk.md) | — | nonlinear / manual (no model) | 0 | Asaumi (2019) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Doki_2018_reference](drugs/drug_repaglinide/Repaglinide_Doki2018_reference.md) | — | parent + metabolite (no model) | 6 (+7 cov.) | Doki K et al., Implications of intercorrelation betwee…, British journal of clinical… (2018) | [10.1111/bcp.13533](https://doi.org/10.1111/bcp.13533) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Gertz_2014_reference](drugs/drug_repaglinide/Repaglinide_Gertz2014_reference.md) | — | 1-compartment (no model) | 0 | Gertz M et al., Reduced physiologically-based pharmacok…, Pharmaceutical research (2014) | [10.1007/s11095-014-1333-3](https://doi.org/10.1007/s11095-014-1333-3) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Ruzilawati_2010_reference](drugs/drug_repaglinide/Repaglinide_Ruzilawati2010_reference.md) | — | 1-compartment (no model) | 2 | Ruzilawati AB et al., Population pharmacokinetic modelling of…, Journal of clinical pharmac… (2010) | [10.1111/j.1365-2710.2009.01042.x](https://doi.org/10.1111/j.1365-2710.2009.01042.x) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **OATP1B1** | `Q22` · Clearance (Clearance)<br>`Q61` · Volume of distribution (Volume of distribution) | transport | [Jamei_2025_PAGE](drugs/drug_repaglinide/pgx_Jamei_2025_PAGE_OATP1B1_Q22.md) | Masoud Jamei et al., Volume of Distribution Covariates That…, PAGE (2025) | — |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=repaglinide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` unknown | DrugBank actor |
| metabolism | liver | `CYP2C8` substrate, `CYP3A4` substrate, `SLCO1B1` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | liver | `ABCB11` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ABCC8 (inhibitor), ABCC9 (blocker), HRH1 (target), OATP1B1 (transport), PPARG (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 16:55 | 0:00 | 2/2/0 | 0/0/0 | 0/0/1 | 1,634/94 | einfracz / qwen3.8-27b | 11 | 3/8 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 292 matched, 58 returned
- **screened:** 9  ·  **relevant:** 3
- **records:** 4  ·  extracted 0  ·  needs review 2  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_12 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Li_2012.pdf` | Li C et al., Effects of efonidipine on the pharmacok…, Journal of pharmacokinetics… (2012) | pd | 5 | [10.1007/s10928-011-9234-0](https://doi.org/10.1007/s10928-011-9234-0) | [22210483](https://www.ncbi.nlm.nih.gov/pubmed/22210483) | metadata signals extractable PD data (indirectresponse) |
| `Lim_2004.pdf` | Lim JG et al., Taurine block of cloned ATP-sensitive K…, Biochemical pharmacology (2004) | pd | 4 | [10.1016/j.bcp.2004.05.050](https://doi.org/10.1016/j.bcp.2004.05.050) | [15294453](https://www.ncbi.nlm.nih.gov/pubmed/15294453) | metadata signals extractable PD data (IC50) |
| `Kalliokoski_2010.pdf` | Kalliokoski A et al., SLCO1B1 polymorphism and oral antidiabe…, Basic & clinical pharmacolo… (2010) | pgx | 8 | [10.1111/j.1742-7843.2010.00581.x](https://doi.org/10.1111/j.1742-7843.2010.00581.x) | [20406215](https://www.ncbi.nlm.nih.gov/pubmed/20406215) | metadata signals extractable PGX data (SLCO1B1, PK/PD-context) |
| `Pei_2018.pdf` | Pei Q et al., Repaglinide-irbesartan drug interaction…, European journal of clinica… (2018) | pgx | 8 | [10.1007/s00228-018-2477-6](https://doi.org/10.1007/s00228-018-2477-6) | [29748863](https://www.ncbi.nlm.nih.gov/pubmed/29748863) | metadata signals extractable PGX data (SLCO1B1, PK/PD-context) |
| `Tomalik-Scharte_2011.pdf` | Tomalik-Scharte D et al., Effect of the CYP2C8 genotype on the ph…, Drug metabolism and disposi… (2011) | pgx | 8 | [10.1124/dmd.110.036921](https://doi.org/10.1124/dmd.110.036921) | [21270106](https://www.ncbi.nlm.nih.gov/pubmed/21270106) | metadata signals extractable PGX data (CYP2C8, PK/PD-context) |
| `Cheng_2025.pdf` | Cheng Y et al., Evaluating the drug-drug interactions o…, Expert opinion on drug meta… (2025) | pgx | 7 | [10.1080/17425255.2024.2428367](https://doi.org/10.1080/17425255.2024.2428367) | [39530130](https://www.ncbi.nlm.nih.gov/pubmed/39530130) | metadata signals extractable PGX data (CYP2C8, PK/PD-context) |
| `Fu_2023.pdf` | Fu M et al., Effect of SHR0302 on the pharmacokineti…, British journal of clinical… (2023) | pgx | 7 | [10.1111/bcp.15856](https://doi.org/10.1111/bcp.15856) | [37464978](https://www.ncbi.nlm.nih.gov/pubmed/37464978) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Mamidi_2017.pdf` | Mamidi RNVS et al., In vitro and physiologically-based phar…, British journal of clinical… (2017) | pgx | 7 | [10.1111/bcp.13186](https://doi.org/10.1111/bcp.13186) | [27862160](https://www.ncbi.nlm.nih.gov/pubmed/27862160) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Melillo_2019.pdf` | Melillo N et al., Accounting for inter-correlation betwee…, Journal of pharmacokinetics… (2019) | pgx | 7 | [10.1007/s10928-019-09627-6](https://doi.org/10.1007/s10928-019-09627-6) | [30905037](https://www.ncbi.nlm.nih.gov/pubmed/30905037) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Varma_2013.pdf` | Varma MV et al., Mechanistic modeling to predict the tra…, Pharmaceutical research (2013) | pgx | 7 | [10.1007/s11095-012-0956-5](https://doi.org/10.1007/s11095-012-0956-5) | [23307347](https://www.ncbi.nlm.nih.gov/pubmed/23307347) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Xiao_2015.pdf` | Xiao Q et al., Physiologically based pharmacokinetics…, Biopharmaceutics & drug dis… (2015) | pgx | 7 | [10.1002/bdd.1987](https://doi.org/10.1002/bdd.1987) | [26296069](https://www.ncbi.nlm.nih.gov/pubmed/26296069) | metadata signals extractable PGX data (CYP2C8, PK/PD-context) |
| `Gan_2010.pdf` | Gan J et al., Repaglinide-gemfibrozil drug interactio…, British journal of clinical… (2010) | pgx | 5 | [10.1111/j.1365-2125.2010.03772.x](https://doi.org/10.1111/j.1365-2125.2010.03772.x) | [21175442](https://www.ncbi.nlm.nih.gov/pubmed/21175442) | metadata signals extractable PGX data (UGT1A1) |

<sub>queue written 2026-12-07 16:55 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Aurinsalo_2026 | not_relevant | 0 | 10 | The study investigates drug-drug interactions (grapefruit juice and lingonberry) on repaglinide PK, but does not report any pharmacogenomic effects (gene variants) on the drug. |
| popPK | Cao_2012 | relevant | 8 | 2 | The study applies a minimal-PBPK model to repaglinide data, but the specific numeric parameter values (clearance, volume, etc.) are not provided in the text evidence. |
| PGx | Chen_2015 | not_relevant | 5 | 0 | The text is a general review introduction that lists relevant genes (e.g., CYP2C9, SLCO1B1) but does not report specific quantitative effect sizes or fitted parameters for repaglinide. |
| PGx | Cheng_2025 | not_relevant | 0 | 0 | The study evaluates drug-drug interactions involving a CYP inhibitor (SHR4640), not the impact of genetic variants or phenotypes on pharmacokinetics. |
| PGx | Dai_2021 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (napabucasin on repaglinide PK), not the effect of a specific gene variant/genotype on a pharmacokinetic parameter. |
| PGx | Doki_2018 | not_relevant | 0 | 0 | The study focuses on physiological enzyme abundance correlations in a PBPK model, not on the effect of specific gene variants or genotypes on pharmacokinetic parameters. |
| PGx | Fu_2023 | not_relevant | 0 | 0 | The study investigates drug-drug interactions with a new compound (SHR0302) and does not report effects of gene variants on repaglinide pharmacokinetics. |
| popPK | Fuhlendorff_1998 | irrelevant | 0 | 0 | The study focuses on the mechanism of action (binding, insulin secretion, exocytosis) and potency (ED50) rather than pharmacokinetic disposition parameters like clearance or volume. |
| PGx | Gan_2010 | not_relevant | 2 | 5 | The paper investigates a drug-drug interaction (gemfibrozil) and mentions a UGT1A1 genotype panel, but it does not report a specific pharmacogenomic effect size (e.g., PK parameter change) linked to the genotype for repaglinide. |
| popPK | Haidar_2002 | irrelevant | 2 | 0 | The paper describes a modeling methodology using neural networks for a Phase 2 trial but provides no quantitative PK parameter values (CL, V, ka, etc.) in the evidence. |
| PGx | Hartauer_2024 | not_relevant | 0 | 0 | The paper investigates rifampicin-mediated drug-drug interactions and zonal transporter distribution, not the effect of genetic variants on pharmacokinetics or pharmacodynamics. |
| PGx | Hoosain_2016 | not_relevant | 0 | 0 | The paper focuses on mapping SLCO1B1 genotype frequencies in Zulu and Cape admixed populations, with no specific pharmacokinetic data for repaglinide. |
| popPK | Hu_2001 | irrelevant | 0 | 0 | The study focuses on in-vitro insulinotropic effects (mechanism of action) rather than quantitative pharmacokinetic parameters (CL, V, etc.) for repaglinide. |
| PGx | Ishii_2018 | not_relevant | 0 | 0 | The paper studies a drug-drug interaction (pharmacokinetic effect of a prodrug) and does not report a pharmacogenomic effect of a gene variant on repaglinide. |
| PGx | Jaiswal_2025 | not_relevant | 0 | 0 | The paper focuses on drug-drug interactions (DDI) and PBPK modeling for dordaviprone, with no data or analysis regarding pharmacogenomic variants or genotypes affecting PK/PD. |
| popPK | Jamei_2025_PAGE | irrelevant | 3 | 8 | The study reports simulation results from a PBPK model, not original quantitative disposition parameters from an in-vivo pharmacokinetic study. |
| PGx | Kahma_2024 | not_relevant | 0 | 0 | The paper reports on in vitro inhibition of CYP enzymes by drug glucuronides, not pharmacogenomic effects on repaglinide PK/PD. |
| PGx | Kajosaari_2005 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions and enzyme contributions using pooled human liver microsomes and recombinant enzymes, but does not report pharmacogenomic effects of specific genetic variants on repaglinide PK/PD parameters. |
| popPK | Kilford_2025_PAGE | irrelevant | 2 | 0 | Repaglinide is used only as a probe substrate in a PBPK network model for drug-drug interactions, and no specific quantitative PK parameter values (CL, V, etc.) are provided in the text. |
| PGx | Kilford_2025_PAGE | not_relevant | 0 | 0 | The paper describes the development of PBPK models for drug-drug interactions and does not report pharmacogenomic effects or genetic variations impacting repaglinide PK/PD. |
| popPK | Leimar_2024_PAGE | relevant | 5 | 1 | The study is a PK/PD modeling study in rats involving repaglinide as an OATP substrate, but specific quantitative disposition parameters (CL, V, etc.) for repaglinide are not provided in the text, only general AUC fold-changes and model performance metrics. |
| PGx | Lenuzza_2016 | not_relevant | 0 | 0 | The paper evaluates the safety and pharmacokinetics of a CYP inhibitor/inducer cocktail (CIME) in healthy volunteers, not the effect of a specific genetic variant on repaglinide pharmacokinetics. |
| popPK | Li_2012 | irrelevant | 0 | 0 | no_text gate: only 152 chars of text extracted (&lt; 400) |
| popPK | Lim_2004 | irrelevant | 0 | 0 | no_text gate: only 131 chars of text extracted (&lt; 400) |
| PD | Lim_2004 | not_relevant | 0 | 0 | The paper investigates the electrophysiological effects of taurine on cloned ATP-sensitive K+ channels in Xenopus oocytes and does not involve repaglinide or any pharmacokinetic/pharmacodynamic modeling. |
| popPK | Loer_2022_PAGE | irrelevant | 2 | 0 | The paper focuses on a PBPK model for clopidogrel, using repaglinide only as a victim drug in a drug-drug interaction simulation to calculate dose adjustments, without reporting repaglinide's specific disposition parameters (CL, V, ka). |
| PGx | Loer_2022_PAGE | not_relevant | 0 | 0 | The paper does not report a pharmacogenomic effect on repaglinide; instead, it reports a drug-drug interaction where clopidogrel (CYP2C8 inhibitor) alters repaglinide's pharmacokinetics. |
| PGx | Mamidi_2017 | not_relevant | 0 | 0 | The paper assesses drug-drug interaction potential of canagliflozin and mentions repaglinide only as a CYP probe substrate in PBPK simulations, without reporting any pharmacogenomic effects. |
| popPK | Mayer_2011 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of glimepiride and glibenclamide, where repaglinide is only used as a negative control for adipogenesis with no PK parameters reported. |
| PD | Mayer_2011 | not_relevant | 0 | 0 | The paper investigates glimepiride and glibenclamide, and explicitly states that repaglinide had no effect on adipogenesis, providing no PD parameters for repaglinide. |
| popPK | Mele_2014 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of muscle atrophy mechanisms, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Melillo_2019 | irrelevant | 0 | 0 | no_text gate: only 177 chars of text extracted (&lt; 400) |
| PGx | Melillo_2019 | not_relevant | 0 | 0 | The paper is a general simulation study regarding sensitivity analysis in PBPK models and does not mention repaglinide or specific pharmacogenomic variants. |
| popPK | Ménochet_2012 | irrelevant | 1 | 0 | The study is an in-vitro mechanistic model of hepatic uptake and metabolism in rat hepatocytes, not a pharmacokinetic disposition study (no CL, V, or half-life in an organism). |
| popPK | Ménochet_2012_2 | irrelevant | 3 | 2 | The study is an in-vitro mechanistic modeling study of uptake kinetics in hepatocytes rather than a physiological pharmacokinetic study, and the specific numeric parameter values are not explicitly listed in the provided evidence. |
| PGx | Ogilvie_2006 | not_relevant | 0 | 0 | The study investigates the mechanism of gemfibrozil-gemfibrozil glucuronide CYP2C8 inhibition in vitro, not the effect of a genetic variant on repaglinide PK/PD. |
| PGx | Pakkir_2018 | not_relevant | 2 | 1 | The paper reviews drug-drug interactions (CYP/OATP inhibitors) but does not report pharmacogenomic variants affecting repaglinide PK/PD. |
| PGx | Sang_2025 | not_relevant | 0 | 0 | The paper reviews drug-drug interactions of isavuconazole and does not report pharmacogenomic effects (gene variants) on repaglinide. |
| popPK | Stader_2019_PAGE | irrelevant | 4 | 1 | The paper reports only simulated ratios and general trends, not specific quantitative parameter values (like absolute CL, V, ka) for repaglinide. |
| PGx | Stenglein_2026 | not_relevant | 0 | 0 | The study focuses on a drug-drug interaction using repaglinide as a CYP2C8 probe substrate for zapnometinib and does not report pharmacogenomic effects on repaglinide parameters. |
| PGx | Topletz-Erickson_2022 | not_relevant | 0 | 0 | The paper describes drug-drug interactions involving repaglinide and tucatinib, not the pharmacogenomic (genetic variant) effects on repaglinide's PK/PD parameters. |
| popPK | Tuerk_2018_PAGE | irrelevant | 1 | 0 | Repaglinide is a victim drug in a gemfibrozil DDI study, and the study refers to pre-existing models for repaglinide rather than deriving new intrinsic PK parameters, with no specific numeric values (CL, V, etc.) for repaglinide provided in the text. |
| PGx | Türk_2020 | not_relevant | 2 | 1 | The paper reports a PBPK model for trimethoprim; while repaglinide is mentioned as a DDI prediction target, the study does not report primary pharmacogenomic effects on repaglinide PK/PD parameters. |
| PGx | Varma_2013 | not_relevant | 0 | 0 | The study focuses on mechanistic modeling of drug-drug interactions (gemfibrozil) and does not report pharmacogenomic effects of genetic variants on repaglinide PK or PD. |
| PGx | Wang_2015 | not_relevant | 0 | 0 | The paper reports drug-drug interactions (pharmacokinetic changes in repaglinide caused by clopidogrel), but does not report pharmacogenomic effects (gene variant/genotype) on repaglinide PK/PD. |
| popPK | Wängler_2004 | irrelevant | 0 | 0 | The study focuses on the synthesis and in vitro receptor binding/secretion of a radio-labeled analog (imaging agent), not on population pharmacokinetic disposition parameters. |
| popPK | Wängler_2004_2 | irrelevant | 1 | 0 | The paper describes the synthesis and initial biodistribution of a radiolabeled derivative of repaglinide for PET imaging, not the pharmacokinetic parameters (CL, V, ka) of the parent drug repaglinide itself. |
| PGx | Xiao_2015 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions (repaglinide inhibiting pioglitazone) and does not report any pharmacogenomic effects (gene variants) on the PK/PD of repaglinide. |
| PGx | Yılmaz_2022 | not_relevant | 0 | 0 | The paper focuses on the diagnosis of MODY using HbA1c and GCK variants and does not mention repaglinide or its pharmacokinetic/pharmacodynamic parameters. |
| PGx | Zhang_2006 | not_relevant | 1 | 0 | The paper reports pharmacogenomic effects for nateglinide, not the target drug repaglinide. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brepaglinide%5D&amp;body=Drug%3A%20repaglinide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_repaglinide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 16:12 UTC</sub>
