<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;alpha-1-acid glycoprotein&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Alpha1AcidGlycoprotein_Keyler1987_reference&quot;,&quot;label&quot;:&quot;Keyler_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_alpha_1_acid_glycoprotein/Alpha1AcidGlycoprotein_Keyler1987_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# alpha-1-acid glycoprotein

- **generic name:** alpha-1-acid glycoprotein
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB18601](https://go.drugbank.com/drugs/DB18601) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Orosomucoid">Wikipedia</a></small></p>

## Start here

> **Keyler_1987_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> male Holtzman rats, n = 6. [Run it in the simulator](drugs/drug_alpha_1_acid_glycoprotein/Alpha1AcidGlycoprotein_Keyler1987_reference.md?tab=Simulation) · [record](drugs/drug_alpha_1_acid_glycoprotein/Alpha1AcidGlycoprotein_Keyler1987_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Keyler_1987_reference](drugs/drug_alpha_1_acid_glycoprotein/Alpha1AcidGlycoprotein_Keyler1987_reference.md) | ▶ model + simulator | 1-compartment, IV | 4 | Keyler DE et al., Pharmacokinetics and toxicity of high-d…, Journal of pharmaceutical s… (1987) | [10.1002/jps.2600760203](https://doi.org/10.1002/jps.2600760203) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2B6** | `Q22` · CL | metabolism | [Aruldhas_2021](drugs/drug_alpha_1_acid_glycoprotein/pgx_Aruldhas_2021_CYP2B6_Q22.md) | Aruldhas BW et al., Pharmacokinetic modeling of R and S-Met…, CPT: pharmacometrics & syst… (2021) | [10.1002/psp4.12687](https://doi.org/10.1002/psp4.12687) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP3A4** | `Q22` · CL | metabolism | [Aruldhas_2021](drugs/drug_alpha_1_acid_glycoprotein/pgx_Aruldhas_2021_CYP3A4_Q22.md) | Aruldhas BW et al., Pharmacokinetic modeling of R and S-Met…, CPT: pharmacometrics & syst… (2021) | [10.1002/psp4.12687](https://doi.org/10.1002/psp4.12687) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ORM1** | `Q64` · V2 | unknown | [Aruldhas_2021](drugs/drug_alpha_1_acid_glycoprotein/pgx_Aruldhas_2021_ORM1_Q64.md) | Aruldhas BW et al., Pharmacokinetic modeling of R and S-Met…, CPT: pharmacometrics & syst… (2021) | [10.1002/psp4.12687](https://doi.org/10.1002/psp4.12687) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=alpha_1_acid_glycoprotein).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ORM1` unknown | PGx paper |
| metabolism | liver | `CYP2B6` metabolism, `CYP3A4` metabolism | PGx paper |
| metabolism | small intestine | `CYP3A4` metabolism | PGx paper |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 19:27 | 11:42 | 1/0/0 | 0/0/0 | 0/0/3 | 280,820/20,908 | einfracz / qwen3.8-27b | 7 | 2/5 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 310 matched, 140 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_26 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Keyler_1987.pdf` | Keyler DE et al., Pharmacokinetics and toxicity of high-d…, Journal of pharmaceutical s… (1987) | popPK | 10 | [10.1002/jps.2600760203](https://doi.org/10.1002/jps.2600760203) | [3572744](https://pubmed.ncbi.nlm.nih.gov/3572744) | The paper reports quantitative pharmacokinetic parameters (Vc, Vss, CL, t1/2) for alpha-1-acid glycoprotein in rats, with all numeric values explicitly stated in the abstract. |
| `Derry_1995.pdf` | Derry CL et al., Pharmacokinetics and pharmacodynamics o…, Journal of clinical psychop… (1995) | pd | 5 | [10.1097/00004714-199506000-00008](https://doi.org/10.1097/00004714-199506000-00008) | [7635997](https://www.ncbi.nlm.nih.gov/pubmed/7635997) | metadata signals extractable PD data (EC50) |
| `Jauregizar_2001.pdf` | Jauregizar N et al., Altered disposition and effect of leris…, Pharmaceutical research (2001) | pd | 5 | [10.1023/a:1011096714860](https://doi.org/10.1023/a:1011096714860) | [11474789](https://www.ncbi.nlm.nih.gov/pubmed/11474789) | metadata signals extractable PD data (sigmoid) |
| `Sager_1986.pdf` | Sager G et al., Effect of serum, alpha-1 acid glycoprot…, Acta pharmacologica et toxi… (1986) | pd | 5 | [10.1111/j.1600-0773.1986.tb00094.x](https://doi.org/10.1111/j.1600-0773.1986.tb00094.x) | [3012942](https://www.ncbi.nlm.nih.gov/pubmed/3012942) | metadata signals extractable PD data (EC50) |
| `Acs_1994.pdf` | Acs G et al., [3H]resiniferatoxin binding to pig dors…, Life sciences (1994) | pd | 4 | [10.1016/0024-3205(94)00643-1](https://doi.org/10.1016/0024-3205(94)00643-1) | [8035647](https://www.ncbi.nlm.nih.gov/pubmed/8035647) | metadata signals extractable PD data (sigmoid) |
| `Chiang_1990.pdf` | Chiang J et al., Pharmacologic activity of prazosin is d…, The Journal of pharmacology… (1990) | pd | 4 |  | [2164099](https://www.ncbi.nlm.nih.gov/pubmed/2164099) | metadata signals extractable PD data (Emax) |
| `Chiang_1991.pdf` | Chiang J et al., The effect of alpha 1-acid glycoprotein…, The Journal of pharmacy and… (1991) | pd | 4 | [10.1111/j.2042-7158.1991.tb03533.x](https://doi.org/10.1111/j.2042-7158.1991.tb03533.x) | [1681068](https://www.ncbi.nlm.nih.gov/pubmed/1681068) | metadata signals extractable PD data (EC50) |
| `García_1995.pdf` | García E et al., Resistance to atracurium in rats with e…, Acta anaesthesiologica Scan… (1995) | pd | 4 | [10.1111/j.1399-6576.1995.tb04221.x](https://doi.org/10.1111/j.1399-6576.1995.tb04221.x) | [8607301](https://www.ncbi.nlm.nih.gov/pubmed/8607301) | metadata signals extractable PD data (sigmoid) |
| `Szallasi_1993.pdf` | Szallasi A et al., Vanilloid (capsaicin) receptor in the r…, The Journal of pharmacology… (1993) | pd | 4 |  | [8355200](https://www.ncbi.nlm.nih.gov/pubmed/8355200) | metadata signals extractable PD data (sigmoid) |
| `Csajka_2016.pdf` | Csajka C et al., Population Genetic-Based Pharmacokineti…, Clinical pharmacokinetics (2016) | pgx | 8 | [10.1007/s40262-016-0415-2](https://doi.org/10.1007/s40262-016-0415-2) | [27286724](https://www.ncbi.nlm.nih.gov/pubmed/27286724) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Goh_2002.pdf` | Goh BC et al., Explaining interindividual variability…, Journal of clinical oncolog… (2002) | pgx | 8 | [10.1200/JCO.2002.01.025](https://doi.org/10.1200/JCO.2002.01.025) | [12202670](https://www.ncbi.nlm.nih.gov/pubmed/12202670) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Henthorn_2026.pdf` | Henthorn TK et al., Population Pharmacokinetics of Intraven…, Clinical pharmacology and t… (2026) | pgx | 8 | [10.1002/cpt.70147](https://doi.org/10.1002/cpt.70147) | [41321181](https://www.ncbi.nlm.nih.gov/pubmed/41321181) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |
| `Khaliq_2000.pdf` | Khaliq Y et al., Single and multiple dose pharmacokineti…, British journal of clinical… (2000) | pgx | 8 | [10.1046/j.1365-2125.2000.00238.x](https://doi.org/10.1046/j.1365-2125.2000.00238.x) | [10930962](https://www.ncbi.nlm.nih.gov/pubmed/10930962) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Scheffler_2011.pdf` | Scheffler M et al., Clinical pharmacokinetics of tyrosine k…, Clinical pharmacokinetics (2011) | pgx | 8 | [10.2165/11587020-000000000-00000](https://doi.org/10.2165/11587020-000000000-00000) | [21553932](https://www.ncbi.nlm.nih.gov/pubmed/21553932) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Yasui-Furukori_2001.pdf` | Yasui-Furukori N et al., Different enantioselective 9-hydroxylat…, Drug metabolism and disposi… (2001) | pgx | 8 |  | [11560868](https://www.ncbi.nlm.nih.gov/pubmed/11560868) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Appel-Dingemanse_2002.pdf` | Appel-Dingemanse S, Clinical pharmacokinetics of tegaserod,…, Clinical pharmacokinetics (2002) | pgx | 7 | [10.2165/00003088-200241130-00002](https://doi.org/10.2165/00003088-200241130-00002) | [12403641](https://www.ncbi.nlm.nih.gov/pubmed/12403641) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Callaghan_1999.pdf` | Callaghan JT et al., Olanzapine. Pharmacokinetic and pharmac…, Clinical pharmacokinetics (1999) | pgx | 7 | [10.2165/00003088-199937030-00001](https://doi.org/10.2165/00003088-199937030-00001) | [10511917](https://www.ncbi.nlm.nih.gov/pubmed/10511917) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Di_2011.pdf` | Di Gion P et al., Clinical pharmacokinetics of tyrosine k…, Clinical pharmacokinetics (2011) | pgx | 7 | [10.2165/11593320-000000000-00000](https://doi.org/10.2165/11593320-000000000-00000) | [21827214](https://www.ncbi.nlm.nih.gov/pubmed/21827214) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Eap_2002.pdf` | Eap CB et al., Interindividual variability of the clin…, Clinical pharmacokinetics (2002) | pgx | 7 | [10.2165/00003088-200241140-00003](https://doi.org/10.2165/00003088-200241140-00003) | [12405865](https://www.ncbi.nlm.nih.gov/pubmed/12405865) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Franco-Salinas_2010.pdf` | Franco-Salinas G et al., Pharmacokinetics and pharmacodynamics o…, Clinical pharmacokinetics (2010) | pgx | 7 | [10.2165/11317580-000000000-00000](https://doi.org/10.2165/11317580-000000000-00000) | [20170206](https://www.ncbi.nlm.nih.gov/pubmed/20170206) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Jang_1997.pdf` | Jang GR et al., Antiprogestin pharmacodynamics, pharmac…, Journal of pharmacokinetics… (1997) | pgx | 7 | [10.1023/a:1025725716343](https://doi.org/10.1023/a:1025725716343) | [9697076](https://www.ncbi.nlm.nih.gov/pubmed/9697076) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Rittweger_2007.pdf` | Rittweger M et al., Clinical pharmacokinetics of darunavir, Clinical pharmacokinetics (2007) | pgx | 7 | [10.2165/00003088-200746090-00002](https://doi.org/10.2165/00003088-200746090-00002) | [17713972](https://www.ncbi.nlm.nih.gov/pubmed/17713972) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Soo_2010.pdf` | Soo GW et al., Differential effects of ketoconazole an…, Anti-cancer drugs (2010) | pgx | 7 |  | [20629201](https://www.ncbi.nlm.nih.gov/pubmed/20629201) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Yamamoto_2000.pdf` | Yamamoto N et al., Correlation between docetaxel clearance…, Journal of clinical oncolog… (2000) | pgx | 7 | [10.1200/JCO.2000.18.11.2301](https://doi.org/10.1200/JCO.2000.18.11.2301) | [10829051](https://www.ncbi.nlm.nih.gov/pubmed/10829051) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Zhong_2018.pdf` | Zhong CC et al., Pharmacokinetics and disposition of anl…, Acta pharmacologica Sinica (2018) | pgx | 7 | [10.1038/aps.2017.199](https://doi.org/10.1038/aps.2017.199) | [29620050](https://www.ncbi.nlm.nih.gov/pubmed/29620050) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Jansson_2003.pdf` | Jansson B et al., Simultaneous enantiospecific separation…, Journal of chromatography.… (2003) | pgx | 5 | [10.1016/s1570-0232(03)00221-6](https://doi.org/10.1016/s1570-0232(03)00221-6) | [12798178](https://www.ncbi.nlm.nih.gov/pubmed/12798178) | metadata signals extractable PGX data (CYP2C19) |

<sub>queue written 2026-12-14 19:24 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aarons_2011 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ropivacaine and its metabolite, using alpha-1-acid-glycoprotein only as a binding protein in the model, not as the subject drug. |
| popPK | Abdalla_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of darunavir, where alpha-1-acid glycoprotein is only a covariate, not the subject drug. |
| popPK | Abraham_1987 | irrelevant | 0 | 0 | The paper describes the purification and biochemical characterization of alpha-1-acid glycoprotein as a modulator of platelet binding, not a pharmacokinetic study of the drug itself. |
| popPK | Acs_1994 | irrelevant | 0 | 0 | no_text gate: only 88 chars of text extracted (&lt; 400) |
| PGx | Adattini_2023 | not_relevant | 0 | 0 | The paper investigates the impact of AAG concentration (phenotype) on imatinib PK, but does not report specific gene variants or genotypes affecting AAG or imatinib parameters. |
| popPK | Ahmed_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of carbamazepine, and alpha-1-acid glycoprotein is only mentioned as a covariate that had no effect on the drug's disposition. |
| PGx | Appel-Dingemanse_2002 | not_relevant | 0 | 0 | The paper describes the clinical pharmacokinetics of tegaserod but does not report pharmacogenomic effects on alpha_1_acid_glycoprotein. |
| PGx | Azzimonti_2003 | not_relevant | 0 | 0 | The paper describes a purification method for alpha-1-acid glycoprotein and its polymorphic variants, but does not report any pharmacokinetic or pharmacodynamic effects of these variants on a drug. |
| PGx | Barry_1997 | not_relevant | 0 | 0 | The paper discusses the pharmacokinetics of HIV protease inhibitors and their binding to alpha-1-acid glycoprotein, but it does not report any pharmacogenomic effects (gene variants) on these parameters. |
| popPK | Bower_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of alfentanil, using alpha-1-acid glycoprotein only as a covariate to explain protein binding changes, not as the subject drug. |
| popPK | Bruno_1996 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for docetaxel, where alpha-1-acid glycoprotein is used only as a covariate, not as the subject drug. |
| popPK | Brynne_1999 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of l-propranolol in rats, and alpha-1-acid glycoprotein is only mentioned as a biomarker with a qualitative observation of increased concentration, not as the subject of a PK parameter estimation. |
| popPK | Calder_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bupivacaine and ropivacaine, using alpha-1-acid glycoprotein only as a covariate to explain protein binding, not as the subject drug. |
| PGx | Callaghan_1999 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetic and pharmacodynamic profile of Olanzapine, not alpha_1_acid_glycoprotein. |
| popPK | Chiang_1990 | irrelevant | 0 | 0 | no_text gate: only 84 chars of text extracted (&lt; 400) |
| popPK | Chiang_1991 | irrelevant | 0 | 0 | no_text gate: only 129 chars of text extracted (&lt; 400) |
| PGx | Costa_2021 | not_relevant | 2 | 5 | The study reports no significant difference in plasma protein binding (a PK parameter) between ORM1 genotypes, thus failing to demonstrate a pharmacogenomic effect. |
| popPK | Csajka_2016 | irrelevant | 0 | 0 | no_text gate: only 134 chars of text extracted (&lt; 400) |
| PGx | Csajka_2016 | not_relevant | 0 | 0 | The paper focuses on methadone pharmacokinetics and QTc interval, not alpha_1_acid_glycoprotein. |
| popPK | Derry_1995 | irrelevant | 0 | 0 | no_text gate: only 110 chars of text extracted (&lt; 400) |
| PGx | Di_2011 | not_relevant | 0 | 0 | The paper focuses on the clinical pharmacokinetics of tyrosine kinase inhibitors, not on the pharmacogenomics of alpha-1-acid-glycoprotein. |
| PGx | Dicks_2024 | not_relevant | 0 | 0 | The paper is a review of cardiovascular disease mechanisms and mentions alpha-1 acid glycoprotein only as a biomarker for obesity, without reporting any pharmacogenomic effects on its PK or PD parameters. |
| popPK | Dosne_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for erdafitinib, with alpha-1-acid-glycoprotein listed only as a covariate, not as the subject drug. |
| popPK | Drusano_2002 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic analysis of abacavir where alpha-1-acid-glycoprotein is used only as a binding protein to test for protein binding effects, not as the subject drug for PK parameter estimation. |
| PGx | Eap_2002 | not_relevant | 0 | 0 | The paper focuses on methadone pharmacokinetics and does not report pharmacogenomic effects on alpha_1_acid_glycoprotein. |
| popPK | Fernandez-Teruel_2019 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for the drug lurbinectedin, where alpha-1-acid glycoprotein is only a covariate, not the subject drug. |
| PGx | Fink_1982 | not_relevant | 0 | 0 | The paper describes a protein variant (P-AGPM) and its association with cancer/leukemia, but does not report a pharmacogenomic effect of a gene variant on the PK or PD of a specific drug. |
| popPK | Foong_2024 | irrelevant | 0 | 0 | The study is a systematic review of lidocaine pharmacokinetics, where alpha-1-acid glycoprotein is mentioned only as a covariate, not as the subject drug. |
| popPK | Foster_2004 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for methadone, with alpha-1-acid-glycoprotein serving only as a covariate, not the subject drug. |
| PGx | Franco-Salinas_2010 | not_relevant | 0 | 0 | The paper compares formulations of tamsulosin and does not report pharmacogenomic effects on alpha_1_acid_glycoprotein. |
| popPK | Fukae_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of valemetostat, where alpha-1-acid glycoprotein (AAG) is only mentioned as a covariate, not as the subject drug. |
| popPK | García_1995 | irrelevant | 0 | 0 | no_text gate: only 88 chars of text extracted (&lt; 400) |
| popPK | Garrido_1999 | irrelevant | 0 | 0 | The paper is a review of methadone pharmacokinetics, where alpha-1-acid glycoprotein is mentioned only as a covariate, not as the subject drug. |
| PGx | Goh_2002 | not_relevant | 0 | 0 | The paper focuses on docetaxel pharmacokinetics and pharmacodynamics, not alpha_1_acid_glycoprotein. |
| popPK | Gonzalez_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for clindamycin, with alpha-1 acid glycoprotein serving only as a covariate, not the subject drug. |
| popPK | Grahnén_1981 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for prazosin, not alpha-1-acid glycoprotein, which is only mentioned as a binding protein. |
| popPK | Gros_2026 | irrelevant | 0 | 0 | The paper is a clinical study on ulcerative colitis and hormonal contraception, where alpha-1-acid glycoprotein is used only as an inflammatory biomarker, not as a subject drug for pharmacokinetic analysis. |
| popPK | Gunnarsson_2007 | irrelevant | 0 | 0 | The study investigates the mechanistic signaling effects of alpha-1-acid glycoprotein on neutrophils (in vitro) and does not report pharmacokinetic disposition parameters. |
| PGx | Heikinheimo_1997 | not_relevant | 0 | 0 | The paper describes the role of alpha-1-acid glycoprotein in mifepristone pharmacokinetics but does not report any genetic variants or genotypes affecting these parameters. |
| PGx | Heikinheimo_2003 | not_relevant | 0 | 0 | The paper discusses the role of alpha-1-acid glycoprotein (AAG) in mifepristone pharmacokinetics but does not report any genetic variants or genotypes affecting AAG levels or function. |
| popPK | Henthorn_2026 | irrelevant | 0 | 0 | no_text gate: only 97 chars of text extracted (&lt; 400) |
| PGx | Henthorn_2026 | not_relevant | 0 | 0 | The paper focuses on the population pharmacokinetics of methadone enantiomers and does not report pharmacogenomic effects on alpha_1_acid_glycoprotein. |
| popPK | Inoue_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for the drug valemetostat, where alpha-1-acid glycoprotein (AAG) is only a covariate affecting protein binding, not the subject drug. |
| PGx | Jang_1997 | not_relevant | 0 | 0 | The paper discusses antiprogestins, not alpha_1_acid_glycoprotein, and does not report pharmacogenomic effects on its PK/PD parameters. |
| PGx | Jansson_2003 | not_relevant | 0 | 0 | The paper describes a chromatographic method for mephenytoin and does not report pharmacogenomic effects on alpha_1_acid_glycoprotein. |
| PGx | Jansson_2006 | not_relevant | 0 | 0 | The paper describes an analytical method using an alpha-1-acid glycoprotein column for separation, not a pharmacogenomic study of the protein's function or a drug's PK/PD parameters. |
| popPK | Jauregizar_2001 | irrelevant | 0 | 0 | no_text gate: only 99 chars of text extracted (&lt; 400) |
| popPK | Jauregizar_2003 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lerisetron, and alpha-1-acid glycoprotein is only measured as a covariate/biomarker, not the subject drug. |
| popPK | Kawata_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for gefitinib, not alpha_1_acid_glycoprotein, which is only a covariate. |
| popPK | Kenmotsu_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of docetaxel, using alpha-1-acid glycoprotein (AAG) only as a covariate/binding protein, not as the subject drug. |
| PGx | Khaliq_2000 | not_relevant | 0 | 0 | The paper focuses on nelfinavir and CYP2C19, not alpha_1_acid_glycoprotein. |
| popPK | Kloprogge_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of quinine, not alpha-1-acid glycoprotein, which is only mentioned as a covariate affecting quinine binding. |
| popPK | Li_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of erdafitinib, using alpha-1-acid glycoprotein (AGP) only as a binding protein/covariate, not as the subject drug. |
| PGx | Locatelli_2005 | not_relevant | 0 | 0 | The paper describes an analytical method for measuring warfarin and mentions AGP as a chiral stationary phase, but does not report pharmacogenomic effects of AGP variants on PK/PD parameters. |
| PGx | Lu_1998 | not_relevant | 0 | 0 | The paper is a general review of research challenges in drug metabolism and mentions alpha-1-acid glycoprotein only as an example of a drug transporter, without reporting any specific pharmacogenomic effects or quantitative data. |
| PGx | Maluck_2024 | not_relevant | 0 | 0 | The paper evaluates the safety and activity of furin inhibitors and mentions binding to alpha-1-acid glycoprotein, but it does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | McAleer_1992 | irrelevant | 0 | 0 | The paper describes an analytical method for warfarin using alpha-1-acid glycoprotein (AGP) as a chiral stationary phase, not a pharmacokinetic study of AGP itself. |
| popPK | Menzel-Soglowek_1992 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of flurbiprofen enantiomers, using alpha-1-acid glycoprotein only as a stationary phase in the HPLC assay, not as the subject drug. |
| PGx | Nakamura_2024 | not_relevant | 0 | 0 | The paper studies the effect of AGP knockout on the pharmacokinetics of other drugs (imatinib, disopyramide), not how a genetic variant affects the PK/PD parameters of alpha_1_acid_glycoprotein itself. |
| popPK | Osborne_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lidocaine, using alpha-1-acid glycoprotein (AAG) only as a binding protein/co-factor in the model, not as the subject drug. |
| popPK | Ozawa_2007 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of docetaxel, using alpha-1-acid glycoprotein only as a covariate for drug effect, not as the subject drug. |
| popPK | Ozawa_2009 | irrelevant | 0 | 0 | The study uses alpha-1-acid glycoprotein (AGP) as a covariate/index for docetaxel dosing, not as the subject drug for PK parameter estimation. |
| PGx | Park_2021 | not_relevant | 0 | 0 | The paper reports the effect of ABCG2/ABCB1 variants on imatinib PK, not on the pharmacokinetics or pharmacodynamics of alpha-1-acid glycoprotein itself. |
| popPK | Patick_1999 | irrelevant | 0 | 0 | The paper describes the in vitro antiviral activity of AG7088, and alpha-1-acid glycoprotein is only mentioned as a protein present in nasal secretions used in the assay, not as the subject drug for PK analysis. |
| PGx | Poland_2001 | not_relevant | 0 | 0 | The paper investigates the glycosylation of alpha-1-acid glycoprotein (AGP) as a biomarker of inflammation in MEFV genotypes, not the pharmacokinetic or pharmacodynamic parameters of a drug. |
| popPK | Rapp_2004 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ropivacaine, with alpha-1-acid glycoprotein (AAG) serving only as a binding protein covariate, not as the subject drug. |
| popPK | Reid_2003 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug NLCQ-1, not for alpha-1-acid-glycoprotein, which is only mentioned as a binding protein. |
| PGx | Rittweger_2007 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics of darunavir, not alpha_1_acid_glycoprotein. |
| popPK | Rodriguez_2004 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for methadone, not for alpha-1-acid glycoprotein, which is used here as a modulator/comparator. |
| popPK | Sager_1986 | irrelevant | 0 | 0 | no_text gate: only 118 chars of text extracted (&lt; 400) |
| popPK | Said_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of imatinib, using alpha-1-acid glycoprotein (AAG) only as a biomarker for protein binding, not as the subject drug. |
| popPK | Saito_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of carvedilol, where alpha-1-acid-glycoprotein (AGP) is only a covariate, not the subject drug. |
| PGx | Saito_2010 | not_relevant | 0 | 0 | The paper investigates the effect of CYP2D6 genotype on carvedilol pharmacokinetics, not the effect of a gene variant on alpha_1_acid_glycoprotein (AGP) levels or function. |
| PGx | Scheffler_2011 | not_relevant | 0 | 0 | The paper focuses on the clinical pharmacokinetics of tyrosine kinase inhibitors (4-anilinoquinazolines) and does not report pharmacogenomic effects on alpha_1_acid_glycoprotein. |
| popPK | Smith_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for clindamycin, where alpha-1 acid glycoprotein is only a covariate, not the subject drug. |
| PGx | Soo_2010 | not_relevant | 0 | 0 | The paper studies the effect of ketoconazole and primaquine on imatinib pharmacokinetics in mice, not the effect of a gene variant on alpha_1_acid_glycoprotein. |
| popPK | Stillemans_2021 | irrelevant | 0 | 0 | The study models the pharmacokinetics of darunavir, using alpha-1 acid glycoprotein (AAG) only as a covariate, not as the subject drug. |
| PGx | Stillemans_2021 | not_relevant | 0 | 0 | The paper reports that alpha-1 acid glycoprotein (AAG) levels are a covariate affecting PK, but it does not report a pharmacogenomic effect (gene variant/genotype) on AAG itself. |
| popPK | Sugihara_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of quinidine in rats, using alpha-1-acid glycoprotein only as a mechanism for altered protein binding, not as the subject drug. |
| popPK | Szallasi_1993 | irrelevant | 0 | 0 | no_text gate: only 138 chars of text extracted (&lt; 400) |
| popPK | Thalmeier_2026 | irrelevant | 0 | 0 | The study measures alpha-1-acid glycoprotein as a biomarker for inflammation in diabetic cats, not as a subject drug for pharmacokinetic analysis. |
| PGx | Tijardović_2022 | not_relevant | 0 | 0 | The paper investigates AGP glycosylation as a biomarker for HNF1A-MODY, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Tsuda_2010 | irrelevant | 0 | 0 | The study reports the population pharmacokinetics of tamsulosin, not alpha-1-acid-glycoprotein, which is only mentioned as a covariate. |
| popPK | Vannice_1983 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of gene expression and protein synthesis in rat hepatoma cells, not a pharmacokinetic study of alpha-1-acid glycoprotein as a drug. |
| PGx | Verma_2022 | not_relevant | 0 | 0 | The text describes the validation of an LC-MS/MS method for a compound (S-011-1559) and lists CYP probe substrates, but does not report any pharmacogenomic effects on alpha_1_acid_glycoprotein. |
| popPK | Verme_1992 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for quinidine, using alpha-1-acid glycoprotein only as a covariate, not as the subject drug. |
| popPK | Veronese_2000 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of amprenavir, and alpha-1-acid-glycoprotein is only mentioned as a binding protein with decreased levels in cirrhotic subjects, not as the subject drug. |
| popPK | Welker_1998 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mibefradil, not alpha-1-acid glycoprotein, which is only mentioned as a binding protein. |
| PGx | Welker_1998 | not_relevant | 0 | 0 | The paper describes the general pharmacokinetics of mibefradil and mentions binding to alpha-1-acid glycoprotein, but it does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PGx | Widmer_2008 | not_relevant | 0 | 0 | The paper investigates the effect of alpha-1-acid glycoprotein levels on imatinib pharmacokinetics, not the effect of a gene variant on alpha-1-acid glycoprotein itself. |
| popPK | Williams_2019 | irrelevant | 0 | 0 | The study models the inflammatory response of alpha-1-acid glycoprotein (AGP) as a biomarker of inflammation, not its pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Wulkersdorfer_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and protein binding of clindamycin, using alpha-1 acid glycoprotein only as a binding partner, not as the subject drug. |
| PGx | Yamamoto_2000 | not_relevant | 0 | 0 | The paper investigates the correlation between docetaxel clearance and CYP activity, not the pharmacokinetics or pharmacodynamics of alpha-1-acid-glycoprotein. |
| PGx | Yamamoto_2005 | not_relevant | 0 | 0 | The study investigates the effect of CYP3A4 activity (via cortisol metabolites) on docetaxel PK, not the effect of a gene variant on alpha-1 acid glycoprotein levels or function. |
| PGx | Yasui-Furukori_2001 | not_relevant | 0 | 0 | The paper focuses on CYP2D6 and CYP3A4 metabolism of risperidone, not alpha_1_acid_glycoprotein. |
| popPK | Zhao_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tizoxanide (metabolite of nitazoxanide), using alpha-1-acid-glycoprotein only as a protein binding component, not as the subject drug. |
| PGx | Zhong_2018 | not_relevant | 0 | 0 | The paper describes the pharmacokinetics of anlotinib in experimental animals and does not report any pharmacogenomic effects on alpha_1_acid_glycoprotein. |
| popPK | van_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of S(-)-propranolol, using alpha-1-acid glycoprotein (AGP) only as a covariate for protein binding, not as the subject drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balpha_1_acid_glycoprotein%5D&amp;body=Drug%3A%20alpha_1_acid_glycoprotein%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_alpha_1_acid_glycoprotein%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-14 19:24 UTC</sub>
