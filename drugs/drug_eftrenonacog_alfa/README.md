<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Eftrenonacog alfa&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;EftrenonacogAlfa_Diao2014_nlmixr2lib&quot;,&quot;label&quot;:&quot;Diao_2014_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_eftrenonacog_alfa/EftrenonacogAlfa_Diao2014_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# Eftrenonacog alfa

- **generic name:** Eftrenonacog alfa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11608](https://go.drugbank.com/drugs/DB11608) · **PubChem:** none
- **groups:** approved

## About

**Description.** Eftrenonacog alfa is a long-acting recombinant fusion protein used in the treatment of hemophilia B. It is comprised of a single molecule of human factor IX (FIX) covalently linked to the constant region (Fc) domain of human IgG1 via recombinant DNA technology in a human embryonic kidney cell line (HEK293H) [A31556]. The presence of the Fc domain extends the terminal half-life which confers clinical benefits of prolonged therapeutic efficacy, less frequent intravenous injections for patient convenience and improved adherence to prophylaxis. 

Hemophilia B is a blood disorder with an incidence of approximately once every 30,000 male births in all populations and ethnic groups [A31557]. It is an X-linked genetic disease caused by mutation of the gene for coagulation protein factor IX (FIX), leading to decreased levels of endogenous factor IX and increased susceptibility to recurrent bleeding episodes caused spontaneously or as a result of accidental or surgical trauma [FDA Label]. When untreated, most patients die from bleeding complications before 25 years of age [A31557]. Eftrenonacog alfa acts as a replacement therapy to restore the levels of factor IX and allow normal hemostasis. 

Eftrenonacog alfa was developed and marketed as Alprolix for intravenous injection by Biogen. It was first approved by the FDA in March 2014 and later approved by the EMA in May 2016. Eftrenonacog alfa treatment demonstrated good tolerability with no reports of inhibitor development in clinical studies [A31556].

**Indication.** Indicated for the treatment and prophylaxis of bleeding in patients of all age with haemophilia B (congenital factor IX deficiency).

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB11608">DrugBank DB11608</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Start here

> **Diao_2014_nlmixr2lib** — <span class="pk-badge pk-badge--blue">Simulated</span> Previously treated patients with severe to moderate haemophilia B (endogenous FIX &lt;= 2 IU/dL); HIV-positive in 3.7%, HCV-positive in 38.5%; FIX genotype 55.5% missense, 17.8% nonsense, 13.3% frameshift, 3.0% splice mutation, 10.4% other; haematocrit median 0.44, albumin median 46 g/L, IgG1 median 7., n = 135. [Run it in the simulator](drugs/drug_eftrenonacog_alfa/EftrenonacogAlfa_Diao2014_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_eftrenonacog_alfa/EftrenonacogAlfa_Diao2014_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Diao_2014_nlmixr2lib](drugs/drug_eftrenonacog_alfa/EftrenonacogAlfa_Diao2014_nlmixr2lib.md) | ▶ model + simulator | 3-compartment, IV | 6 | Diao L et al., Population pharmacokinetic modelling of…, Clinical pharmacokinetics (2014) | [10.1007/s40262-013-0129-7](https://doi.org/10.1007/s40262-013-0129-7) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=eftrenonacog_alfa).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: FCGRT (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| not captured | not captured | 1/0/0 | 0/0/0 | 0/0/0 | not captured | not captured | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 15 matched, 15 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Beftrenonacog_alfa%5D&amp;body=Drug%3A%20eftrenonacog_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_eftrenonacog_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
